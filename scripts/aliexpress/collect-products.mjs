import fs from "node:fs/promises";
import path from "node:path";
import { loadEnvFile } from "node:process";
import { parseArgs } from "node:util";

import { chromium } from "playwright";

import {
  getDropshipperSkuDetail,
  hasAliExpressApiCredentials,
  mapDropshipperDetailToRawPatch,
  queryAffiliateProducts
} from "./lib/api-client.mjs";
import { extractItemId } from "./lib/review-normalizer.mjs";
import { buildAliExpressSearchUrl, extractProductLinks, normalizeAliExpressProductUrl } from "./lib/search-utils.mjs";
import { readSiteProductKeywordJobs } from "./lib/site-keywords.mjs";
import { parseVisibleAliExpressPage } from "./lib/web-fallback-parser.mjs";

const root = process.cwd();

try {
  loadEnvFile(path.resolve(root, ".env"));
} catch (error) {
  if (error.code !== "ENOENT") {
    console.warn(`[env] ${error.message}`);
  }
}

const { values } = parseArgs({
  options: {
    keywords: { type: "string" },
    urls: { type: "string" },
    "target-slug": { type: "string" },
    input: { type: "string", default: "data/aliexpress/keywords.example.json" },
    source: { type: "string", default: "site" },
    provider: { type: "string", default: "auto" },
    category: { type: "string", default: "needs-category" },
    output: { type: "string", default: "data/aliexpress/raw" },
    "max-pages": { type: "string", default: "1" },
    "max-products": { type: "string", default: "12" },
    "site-limit": { type: "string", default: "24" },
    "ship-to": { type: "string", default: "US" },
    "delay-min": { type: "string", default: "8000" },
    "delay-max": { type: "string", default: "15000" },
    headful: { type: "boolean", default: false }
  }
});

const jobs = await readKeywordJobs(values);
const provider = normalizeProvider(values.provider);
const maxPages = positiveNumber(values["max-pages"], 1);
const maxProducts = positiveNumber(values["max-products"], 12);
const delayMin = positiveNumber(values["delay-min"], 8000);
const delayMax = Math.max(delayMin, positiveNumber(values["delay-max"], 15000));
const outputDir = path.resolve(root, values.output);
const apiAvailable = hasAliExpressApiCredentials(process.env);
const errors = [];
const captured = [];
let browser = null;
let context = null;
let page = null;

await fs.mkdir(outputDir, { recursive: true });

try {
  const productQueue = [];
  const seenProductUrls = new Set();

  addDirectUrlCandidates({ productQueue, seenProductUrls });

  if (productQueue.length === 0 && (provider === "api" || provider === "auto") && apiAvailable) {
    await collectApiCandidates({ jobs, productQueue, seenProductUrls });
  } else if (provider === "api") {
    errors.push({
      stage: "api",
      message: "ALIEXPRESS_APP_KEY and ALIEXPRESS_APP_SECRET are required for --provider api"
    });
  }

  if (!values.urls && provider !== "api" && productQueue.length < maxProducts) {
    await collectWebCandidates({ jobs, productQueue, seenProductUrls });
  }

  for (const product of productQueue.slice(0, maxProducts)) {
    console.log(`[product] ${product.sourceUrl}`);

    try {
      const webRawProduct = provider === "api" ? null : await captureWebProduct(product.sourceUrl);
      const payload = mergeRawProducts({
        apiRawProduct: product.rawProduct,
        webRawProduct,
        product
      });
      const itemId = extractItemId(product.sourceUrl) || Date.now().toString();
      const filePath = path.join(outputDir, `${itemId}.json`);

      await fs.writeFile(filePath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
      captured.push({
        sourceUrl: product.sourceUrl,
        filePath,
        provider: product.rawProduct ? "api-first" : "web"
      });
    } catch (error) {
      errors.push({
        stage: "product",
        sourceUrl: product.sourceUrl,
        message: error.message
      });
    }

    await randomDelay(delayMin, delayMax);
  }
} finally {
  if (browser) {
    await browser.close();
  }
}

function addDirectUrlCandidates({ productQueue, seenProductUrls }) {
  if (!values.urls) {
    return;
  }

  for (const sourceUrl of values.urls.split(",").map(normalizeAliExpressProductUrl).filter(Boolean)) {
    if (seenProductUrls.has(sourceUrl) || productQueue.length >= maxProducts) continue;
    seenProductUrls.add(sourceUrl);
    productQueue.push({
      sourceUrl,
      keyword: "direct-url",
      categorySlug: values.category,
      sourceProductSlug: values["target-slug"] || ""
    });
  }
}

await fs.writeFile(
  path.join(outputDir, "session-summary.json"),
  `${JSON.stringify({ captured, errors, provider, apiAvailable, finishedAt: new Date().toISOString() }, null, 2)}\n`,
  "utf8"
);

console.log(`[done] captured ${captured.length} products; ${errors.length} errors`);

async function collectApiCandidates({ jobs, productQueue, seenProductUrls }) {
  for (const job of jobs) {
    if (productQueue.length >= maxProducts) break;

    for (let pageNumber = 1; pageNumber <= maxPages; pageNumber += 1) {
      if (productQueue.length >= maxProducts) break;

      console.log(`[api search] ${job.keyword} page ${pageNumber}`);

      try {
        const rawProducts = await queryAffiliateProducts({
          keyword: job.keyword,
          categorySlug: job.categorySlug,
          page: pageNumber,
          pageSize: Math.min(50, maxProducts)
        });

        for (const rawProduct of rawProducts) {
          if (!rawProduct.sourceUrl || seenProductUrls.has(rawProduct.sourceUrl)) continue;
          const enrichedRawProduct = await enrichRawProductFromApi(rawProduct);
          seenProductUrls.add(rawProduct.sourceUrl);
          productQueue.push({
            sourceUrl: rawProduct.sourceUrl,
            keyword: job.keyword,
            categorySlug: job.categorySlug,
            sourceProductSlug: job.sourceProductSlug,
            rawProduct: enrichedRawProduct
          });
          if (productQueue.length >= maxProducts) break;
        }
      } catch (error) {
        errors.push({
          stage: "api-search",
          keyword: job.keyword,
          page: pageNumber,
          message: error.message
        });
        if (provider === "api") break;
      }
    }
  }
}

async function enrichRawProductFromApi(rawProduct) {
  if (!process.env.ALIEXPRESS_DS_ACCESS_TOKEN || !rawProduct.sourceItemId) {
    return rawProduct;
  }

  try {
    const dsDetail = await getDropshipperSkuDetail({ productId: rawProduct.sourceItemId });
    const patch = mapDropshipperDetailToRawPatch(dsDetail);

    return {
      ...rawProduct,
      specifications: patch.specifications.length > 0 ? patch.specifications : rawProduct.specifications,
      options: patch.options.length > 0 ? patch.options : rawProduct.options,
      variants: patch.variants.length > 0 ? patch.variants : rawProduct.variants,
      apiCaptured: {
        ...(rawProduct.apiCaptured ?? {}),
        dropshipper: dsDetail
      }
    };
  } catch (error) {
    errors.push({
      stage: "api-dropshipper-detail",
      sourceUrl: rawProduct.sourceUrl,
      message: error.message
    });
    return rawProduct;
  }
}

async function collectWebCandidates({ jobs, productQueue, seenProductUrls }) {
  for (const job of jobs) {
    if (productQueue.length >= maxProducts) break;

    for (let pageNumber = 1; pageNumber <= maxPages; pageNumber += 1) {
      if (productQueue.length >= maxProducts) break;

      const searchUrl = buildAliExpressSearchUrl({
        keyword: job.keyword,
        page: pageNumber,
        shipTo: values["ship-to"]
      });

      console.log(`[web search] ${searchUrl.toString()}`);

      try {
        const activePage = await ensurePage();
        await activePage.goto(searchUrl.toString(), { waitUntil: "domcontentloaded", timeout: 60000 });
        await activePage.waitForTimeout(3000);
        const markup = await activePage.content();
        const links = unique([
          ...extractProductLinks(markup),
          ...(await activePage.evaluate(() =>
            Array.from(document.querySelectorAll("a[href]"), (link) => link.getAttribute("href") || "")
          )).map(normalizeAliExpressProductUrl)
        ]).filter(Boolean);

        for (const sourceUrl of links) {
          if (seenProductUrls.has(sourceUrl)) continue;
          seenProductUrls.add(sourceUrl);
          productQueue.push({
            sourceUrl,
            keyword: job.keyword,
            categorySlug: job.categorySlug,
            sourceProductSlug: job.sourceProductSlug
          });
          if (productQueue.length >= maxProducts) break;
        }
      } catch (error) {
        errors.push({
          stage: "web-search",
          keyword: job.keyword,
          page: pageNumber,
          message: error.message
        });
      }

      await randomDelay(delayMin, delayMax);
    }
  }
}

async function captureWebProduct(sourceUrl) {
  const activePage = await ensurePage();
  await activePage.goto(sourceUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
  await activePage.waitForTimeout(4000);

  const snapshot = await activePage.evaluate(() => {
    const text = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
    const attr = (selector, name) => document.querySelector(selector)?.getAttribute(name) || "";
    const normalizeUrl = (value) => {
      const raw = text(value);
      if (!raw) return "";
      return raw.startsWith("//") ? `https:${raw}` : raw;
    };
    const unique = (items) => Array.from(new Set(items.map(normalizeUrl).filter(Boolean)));
    const readJsonSafe = (value) => {
      try {
        return JSON.parse(JSON.stringify(value));
      } catch {
        return null;
      }
    };
    const state =
      readJsonSafe(window.runParams?.data) ||
      readJsonSafe(window.__INIT_DATA__) ||
      readJsonSafe(window.__AER_DATA__) ||
      null;
    const title =
      text(state?.titleModule?.subject) ||
      text(state?.productInfoComponent?.subject) ||
      text(document.querySelector("h1")?.textContent) ||
      text(attr('meta[property="og:title"]', "content")).replace(/\s+-\s+AliExpress.*$/i, "");
    const imageModule = state?.imageModule || state?.productImageComponent || {};
    const stateImages = [
      imageModule.imagePath,
      ...(Array.isArray(imageModule.imagePathList) ? imageModule.imagePathList : []),
      ...(Array.isArray(imageModule.images) ? imageModule.images.map((item) => item?.imgUrl || item?.url || item) : [])
    ];
    const domImages = Array.from(document.querySelectorAll("img"), (image) =>
      image.currentSrc || image.src || image.getAttribute("data-src") || image.getAttribute("src")
    ).filter((url) => /alicdn|aliexpress/i.test(url || ""));
    const sampleImages = unique([attr('meta[property="og:image"]', "content"), ...stateImages, ...domImages]);
    const priceModule = state?.priceModule || state?.priceComponent || {};
    const priceText =
      text(priceModule.formatedActivityPrice) ||
      text(priceModule.formatedPrice) ||
      text(priceModule.minActivityAmount?.value) ||
      text(document.body.innerText.match(/US\s*\$?\s*([0-9]+(?:\.[0-9]{1,2})?)/i)?.[0]);
    const price = Number(priceText.replace(/[^0-9.]/g, "")) || null;
    const currency = /\bEUR\b|€/.test(priceText) ? "EUR" : "USD";
    const skuModule = state?.skuModule || state?.skuComponent || {};
    const skuProperties = Array.isArray(skuModule.productSKUPropertyList)
      ? skuModule.productSKUPropertyList
      : Array.isArray(skuModule.skuProperties)
        ? skuModule.skuProperties
        : [];
    const options = skuProperties
      .map((property) => ({
        name: text(property.skuPropertyName || property.name || property.propertyName),
        values: (property.skuPropertyValues || property.values || [])
          .map((item) => text(item.propertyValueName || item.name || item.value || item.skuPropertyValueShowOrder))
          .filter(Boolean)
      }))
      .filter((option) => option.name && option.values.length > 0);
    const propertyLookup = new Map();
    for (const property of skuProperties) {
      const propertyName = text(property.skuPropertyName || property.name || property.propertyName);
      for (const value of property.skuPropertyValues || property.values || []) {
        const key = text(value.propertyValueId || value.skuPropertyValueId || value.id);
        const valueName = text(value.propertyValueName || value.name || value.value);
        if (key && propertyName && valueName) {
          propertyLookup.set(key, { propertyName, valueName, image: value.skuPropertyImagePath || value.imageUrl || "" });
        }
      }
    }
    const skuPriceList = Array.isArray(skuModule.skuPriceList)
      ? skuModule.skuPriceList
      : Array.isArray(skuModule.productSKUPriceList)
        ? skuModule.productSKUPriceList
        : [];
    const variants = skuPriceList
      .map((sku, index) => {
        const rawId = text(sku.skuId || sku.skuAttr || sku.skuPropIds || sku.id);
        const optionValues = {};
        for (const id of rawId.match(/\d+/g) || []) {
          const option = propertyLookup.get(id);
          if (option) {
            optionValues[option.propertyName] = option.valueName;
          }
        }
        const image = [...Object.values(optionValues)]
          .map((valueName) => {
            for (const option of propertyLookup.values()) {
              if (option.valueName === valueName) return option.image;
            }
            return "";
          })
          .find(Boolean);

        return {
          sku: text(sku.skuId || sku.id || `variant-${index + 1}`),
          sourceSkuId: text(sku.skuId || sku.id),
          optionValues,
          price:
            Number(
              text(
                sku.skuVal?.skuAmount?.value ||
                  sku.skuVal?.actSkuMultiCurrencyCalPrice ||
                  sku.skuVal?.skuActivityAmount?.value ||
                  price
              ).replace(/[^0-9.]/g, "")
            ) || price,
          currency,
          image: normalizeUrl(image),
          available: sku.skuVal?.availQuantity === undefined ? true : Number(sku.skuVal.availQuantity) > 0
        };
      })
      .filter((variant) => variant.sku);
    const specRows = Array.from(
      document.querySelectorAll('[class*="specification"] li, [class*="Specification"] li, [class*="spec"] li, table tr'),
      (row) => text(row.textContent)
    );
    const specifications = specRows
      .map((row) => {
        const parts = row.split(/:|\n/).map(text).filter(Boolean);
        if (parts.length < 2) return null;
        return { name: parts[0], value: parts.slice(1).join(": ") };
      })
      .filter(Boolean)
      .slice(0, 40);

    return {
      documentTitle: document.title,
      h1: text(document.querySelector("h1")?.textContent),
      ogTitle: attr('meta[property="og:title"]', "content"),
      bodyText: text(document.body?.innerText || ""),
      title,
      price,
      currency,
      sampleImages,
      specifications,
      options,
      variants
    };
  });
  const visibleFallback = parseVisibleAliExpressPage(snapshot);

  return {
    title: snapshot.title && !/^aliexpress$/i.test(snapshot.title) ? snapshot.title : visibleFallback.title,
    price: snapshot.price ?? visibleFallback.price,
    currency: snapshot.price ? snapshot.currency : visibleFallback.currency,
    sampleImages: snapshot.sampleImages,
    specifications: snapshot.specifications.length > 0 ? snapshot.specifications : visibleFallback.specifications,
    options: snapshot.options.length > 0 ? snapshot.options : visibleFallback.options,
    variants: snapshot.variants
  };
}

function mergeRawProducts({ apiRawProduct, webRawProduct, product }) {
  const raw = {
    ...(apiRawProduct ?? {}),
    ...(webRawProduct ?? {})
  };

  return {
    ...raw,
    sourceUrl: product.sourceUrl,
    keyword: product.keyword,
    categorySlug: product.categorySlug,
    sourceProductSlug: product.sourceProductSlug,
    sampleImages: unique([...(apiRawProduct?.sampleImages ?? []), ...(webRawProduct?.sampleImages ?? [])]),
    specifications:
      webRawProduct?.specifications?.length > 0 ? webRawProduct.specifications : (apiRawProduct?.specifications ?? []),
    options: webRawProduct?.options?.length > 0 ? webRawProduct.options : (apiRawProduct?.options ?? []),
    variants: webRawProduct?.variants?.length > 0 ? webRawProduct.variants : (apiRawProduct?.variants ?? [])
  };
}

async function ensurePage() {
  if (page) {
    return page;
  }

  browser = await chromium.launch({
    headless: !values.headful
  });
  context = await browser.newContext({
    locale: "en-US",
    timezoneId: "America/Los_Angeles",
    viewport: { width: 1366, height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
  });
  page = await context.newPage();
  return page;
}

async function readKeywordJobs(options) {
  if (options.keywords) {
    return options.keywords
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean)
      .map((keyword) => ({
        keyword,
        categorySlug: options.category
      }));
  }

  if (options.source === "site") {
    return readSiteProductKeywordJobs({
      root,
      limit: positiveNumber(options["site-limit"], 24)
    });
  }

  const inputPath = path.resolve(root, options.input);
  const raw = await fs.readFile(inputPath, "utf8");
  const parsed = JSON.parse(stripBom(raw));
  const entries = Array.isArray(parsed) ? parsed : parsed.keywords;

  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error(`No keyword jobs found in ${inputPath}`);
  }

  return entries
    .map((entry) => ({
      keyword: String(entry.keyword ?? entry).trim(),
      categorySlug: String(entry.categorySlug ?? options.category).trim() || "needs-category"
    }))
    .filter((entry) => entry.keyword);
}

function normalizeProvider(value) {
  if (value === "api" || value === "web" || value === "auto") {
    return value;
  }

  return "auto";
}

function positiveNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

async function randomDelay(min, max) {
  const duration = Math.floor(min + Math.random() * (max - min + 1));
  await new Promise((resolve) => setTimeout(resolve, duration));
}

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
