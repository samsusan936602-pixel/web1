import crypto from "node:crypto";

import { normalizeAliExpressProductUrl } from "./search-utils.mjs";

export const DEFAULT_TOP_ENDPOINT = "https://api-sg.aliexpress.com/sync";
export const DEFAULT_METHODS = {
  affiliateProductQuery: "aliexpress.affiliate.product.query",
  affiliateProductDetail: "aliexpress.affiliate.productdetail.get",
  dropshipperProductSimpleQuery: "aliexpress.offer.ds.product.simplequery"
};

export function hasAliExpressApiCredentials(env = process.env) {
  return Boolean(env.ALIEXPRESS_APP_KEY && env.ALIEXPRESS_APP_SECRET);
}

export function buildTopApiRequest({
  endpoint = DEFAULT_TOP_ENDPOINT,
  appKey,
  appSecret,
  method,
  params = {},
  timestamp = formatTopTimestamp(new Date())
}) {
  if (!appKey || !appSecret) {
    throw new Error("ALIEXPRESS_APP_KEY and ALIEXPRESS_APP_SECRET are required for API mode");
  }

  const requestParams = {
    method,
    app_key: appKey,
    timestamp,
    format: "json",
    v: "2.0",
    sign_method: "md5",
    ...params
  };
  requestParams.sign = topSign(requestParams, appSecret);

  const url = new URL(endpoint);
  for (const [key, value] of Object.entries(requestParams)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  return {
    url,
    params: requestParams
  };
}

export function topSign(params, appSecret) {
  const canonical = Object.entries(params)
    .filter(([key, value]) => key !== "sign" && value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => `${key}${value}`)
    .join("");

  return crypto
    .createHash("md5")
    .update(`${appSecret}${canonical}${appSecret}`, "utf8")
    .digest("hex")
    .toUpperCase();
}

export async function callTopApi({ fetchImpl = fetch, env = process.env, method, params, endpoint = env.ALIEXPRESS_TOP_ENDPOINT || DEFAULT_TOP_ENDPOINT }) {
  const request = buildTopApiRequest({
    endpoint,
    appKey: env.ALIEXPRESS_APP_KEY,
    appSecret: env.ALIEXPRESS_APP_SECRET,
    method,
    params
  });
  const response = await fetchImpl(request.url);
  const text = await response.text();

  if (!response.ok) {
    throw new Error(`AliExpress API HTTP ${response.status}: ${text.slice(0, 300)}`);
  }

  return JSON.parse(stripBom(text));
}

export async function queryAffiliateProducts({ keyword, categorySlug, page = 1, pageSize = 20, env = process.env, fetchImpl = fetch }) {
  const payload = await callTopApi({
    env,
    fetchImpl,
    method: env.ALIEXPRESS_METHOD_PRODUCT_QUERY || DEFAULT_METHODS.affiliateProductQuery,
    params: {
      keywords: keyword,
      page_no: page,
      page_size: pageSize,
      target_currency: env.ALIEXPRESS_TARGET_CURRENCY || "USD",
      target_language: env.ALIEXPRESS_TARGET_LANGUAGE || "EN",
      ship_to_country: env.ALIEXPRESS_SHIP_TO_COUNTRY || "US"
    }
  });
  const products = readAffiliateProducts(payload);

  return products.map((product) =>
    affiliateProductToRawProduct(product, {
      keyword,
      categorySlug
    })
  );
}

export async function getAffiliateProductDetail({ productId, env = process.env, fetchImpl = fetch }) {
  return callTopApi({
    env,
    fetchImpl,
    method: env.ALIEXPRESS_METHOD_PRODUCT_DETAIL || DEFAULT_METHODS.affiliateProductDetail,
    params: {
      product_ids: productId,
      target_currency: env.ALIEXPRESS_TARGET_CURRENCY || "USD",
      target_language: env.ALIEXPRESS_TARGET_LANGUAGE || "EN",
      ship_to_country: env.ALIEXPRESS_SHIP_TO_COUNTRY || "US"
    }
  });
}

export async function getDropshipperSkuDetail({ productId, env = process.env, fetchImpl = fetch }) {
  if (!env.ALIEXPRESS_DS_ACCESS_TOKEN) {
    return null;
  }

  return callTopApi({
    env,
    fetchImpl,
    method: env.ALIEXPRESS_METHOD_DS_PRODUCT_SIMPLEQUERY || DEFAULT_METHODS.dropshipperProductSimpleQuery,
    params: {
      product_id: productId,
      session: env.ALIEXPRESS_DS_ACCESS_TOKEN
    }
  });
}

export function mapDropshipperDetailToRawPatch(payload) {
  const root =
    payload?.aliexpress_offer_ds_product_simplequery_response ||
    payload?.result ||
    payload?.aeop_ae_product_propertys ||
    payload ||
    {};
  const skuItems = asArray(
    root?.result?.ae_item_sku_info_dtos?.ae_item_sku_info_d_t_o ||
      root?.ae_item_sku_info_dtos?.ae_item_sku_info_d_t_o ||
      root?.ae_item_sku_info_d_t_o ||
      root?.sku_info ||
      root?.skuInfos
  );
  const specifications = asArray(
    root?.result?.ae_item_properties?.ae_item_property || root?.ae_item_properties?.ae_item_property || root?.properties
  )
    .map((item) => ({
      name: normalizeText(item.attr_name || item.name || item.property_name),
      value: normalizeText(item.attr_value || item.value || item.property_value)
    }))
    .filter((item) => item.name && item.value);
  const optionMap = new Map();
  const variants = skuItems
    .map((sku, index) => {
      const optionValues = parseSkuAttributes(sku.sku_attr || sku.skuAttr || sku.sku_property || sku.properties);

      for (const [name, value] of Object.entries(optionValues)) {
        if (!optionMap.has(name)) optionMap.set(name, new Set());
        optionMap.get(name).add(value);
      }

      const price = Number(normalizeText(sku.offer_sale_price || sku.sku_price || sku.price).replace(/[^0-9.]/g, ""));

      return {
        sku: normalizeText(sku.sku_code || sku.skuCode || sku.sku_id || sku.id || `variant-${index + 1}`),
        sourceSkuId: normalizeText(sku.sku_id || sku.id),
        optionValues,
        price: Number.isFinite(price) ? price : null,
        currency: "USD",
        image: normalizeText(sku.sku_img || sku.sku_image || sku.image),
        available: sku.ipm_sku_stock === undefined ? true : Number(sku.ipm_sku_stock) > 0
      };
    })
    .filter((variant) => variant.sku);
  const options = Array.from(optionMap.entries()).map(([name, values]) => ({
    name,
    values: Array.from(values)
  }));

  return {
    specifications,
    options,
    variants
  };
}

export function affiliateProductToRawProduct(product, context = {}) {
  const productId = normalizeText(product.product_id || product.productId || product.item_id);
  const sourceUrl = normalizeAliExpressProductUrl(
    product.product_detail_url || product.productDetailUrl || `https://www.aliexpress.com/item/${productId}.html`
  );
  const imageUrls = readImageUrls(product);
  const mainImage = normalizeText(product.product_main_image_url || product.productMainImageUrl);
  const price = Number(normalizeText(product.target_sale_price || product.sale_price || product.app_sale_price).replace(/[^0-9.]/g, ""));

  return {
    sourcePlatform: "aliexpress-api",
    sourceUrl,
    sourceItemId: productId,
    title: normalizeText(product.product_title || product.productTitle || product.title),
    categorySlug: normalizeText(context.categorySlug),
    keyword: normalizeText(context.keyword),
    currency: normalizeText(product.target_sale_price_currency || product.currency || "USD").toUpperCase(),
    price: Number.isFinite(price) ? price : null,
    sampleImages: unique([mainImage, ...imageUrls]),
    specifications: [],
    options: [],
    variants: [],
    apiCaptured: {
      affiliate: product
    }
  };
}

function readAffiliateProducts(payload) {
  const result =
    payload?.aliexpress_affiliate_product_query_response?.resp_result?.result?.products?.product ||
    payload?.resp_result?.result?.products?.product ||
    payload?.result?.products?.product ||
    payload?.products?.product ||
    payload?.products ||
    [];

  return Array.isArray(result) ? result : [result].filter(Boolean);
}

function readImageUrls(product) {
  const raw = product.product_small_image_urls || product.small_image_urls || product.productSmallImageUrls || [];

  if (Array.isArray(raw)) {
    return raw.map(normalizeText);
  }

  if (Array.isArray(raw.string)) {
    return raw.string.map(normalizeText);
  }

  if (typeof raw === "string") {
    return raw.split(";").map(normalizeText);
  }

  return [];
}

function parseSkuAttributes(value) {
  if (!value) {
    return {};
  }

  if (typeof value === "object" && !Array.isArray(value)) {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, itemValue]) => [normalizeText(key), normalizeText(itemValue)])
        .filter(([key, itemValue]) => key && itemValue)
    );
  }

  const result = {};
  const parts = String(value)
    .split(/;|\|/)
    .map(normalizeText)
    .filter(Boolean);

  for (const part of parts) {
    const [name, ...rest] = part.split(/:|=/).map(normalizeText);
    const itemValue = rest.join(": ");
    if (name && itemValue) {
      result[name] = itemValue;
    }
  }

  return result;
}

function asArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  return value ? [value] : [];
}

function formatTopTimestamp(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(
    date.getUTCHours()
  )}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}

function unique(values) {
  return Array.from(new Set(values.map(normalizeText).filter(Boolean)));
}

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
