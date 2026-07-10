import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { fetchUsdExchangeRates } from "./lib/currency-utils.mjs";
import { displayNameFromReview, mergeReviewProductsIntoCatalog } from "./lib/import-products.mjs";
import { readSiteProductKeywordJobs } from "./lib/site-keywords.mjs";

const root = process.cwd();
const preferredGalleryCandidateBySku = {
  "1005002726349730": 5,
  "1005003171237386": 7,
  "1005003868722910": 3,
  "1005004270978021": 1,
  "1005004686667238": 7,
  "1005005270910767": 6,
  "1005005944515611": 3,
  "1005005950217598": 1,
  "1005005881589297": 3,
  "1005006020034171": 7,
  "1005006207796727": 6,
  "1005006266533639": 4,
  "1005006320129454": 1,
  "1005006335174521": 5,
  "1005006504738846": 7,
  "1005006949786673": 7,
  "1005007178266623": 5,
  "1005007275370117": 3,
  "1005007180775278": 1,
  "1005007221093843": 4,
  "1005007991913414": 7,
  "1005008059948283": 6,
  "1005008146651358": 4,
  "1005008324756693": 6,
  "1005008357502706": 4,
  "1005008677667721": 6,
  "1005009438174110": 4,
  "1005009496331862": 6,
  "1005008976116449": 4,
  "1005009013997283": 4,
  "1005009418020605": 4,
  "1005009524939367": 6,
  "1005009637796482": 6,
  "1005009669015232": 7,
  "1005009920813555": 3,
  "1005009933179757": 3,
  "1005010158916579": 1,
  "1005010264096727": 7,
  "1005010246703433": 6,
  "1005010518748933": 3,
  "1005010644925096": 2,
  "1005010720710135": 4,
  "1005011564848162": 4,
  "1005011572053113": 3,
  "1005011607162044": 7,
  "1005011671740851": 5,
  "1005011689244032": 1,
  "1005011828274170": 4,
  "1005011829948271": 3,
  "1005011808850716": 6,
  "1005011880982166": 3,
  "1005011938695413": 3,
  "1005011917686604": 6,
  "1005011940766550": 6,
  "1005012030881843": 1,
  "1005012092796559": 5,
  "1005012160528953": 1,
  "1005012170346977": 7,
  "1005012190306523": 1,
  "1005012226523566": 7,
  "1005012306635047": 7,
  "1005012307182175": 1,
  "1005012325310624": 7,
  "1005012363156719": 4,
  "1005012374536769": 4,
  "1005012374367596": 1,
  "1005012392429942": 4,
  "1005012465821315": 1,
  "1005012509585222": 6,
  "1005012585217943": 6,
  "1005012602776387": 2,
  "32857285273": 4
};
const preferredDetailGalleryCandidatesBySku = {
  "1005009496331862": [4, 5, 6]
};
const fallbackDetailFilenamesBySku = {
  "1005005881589297": ["detail-fallback-1.jpg"],
  "1005005983069143": ["detail-fallback-1.jpg", "detail-fallback-2.jpg"]
};
const curatedLocalImagesBySku = {
  "1005006320129454": {
    main: "detail-1.avif",
    gallery: ["detail-2.avif"]
  }
};
const inferredVariantOptionsBySku = {
  "1005003868722910": { name: "Color", values: ["White", "Sage Green", "Soft Yellow"] },
  "1005004686667238": { name: "Shape", values: ["Starfish", "Shell", "Conch"] },
  "1005005270910767": {
    name: "Pattern",
    values: ["Red Floral", "Pineapple", "Blue Fruit", "Orange Fruit", "Green Tree", "Black Grid", "Green Floral", "Pink Bunny"]
  },
  "1005005950217598": { name: "Color", values: ["Natural", "Taupe", "Ivory"] },
  "1005006020034171": { name: "Color", values: ["Orange", "Green", "Blue", "Pink"] },
  "1005006320129454": { name: "Color", values: ["Blue", "Gray", "Black"] },
  "1005007180775278": { name: "Color", values: ["Black Checker", "Green Checker"] },
  "1005009438174110": { name: "Pattern", values: ["Blue Floral", "White Floral", "Gray Floral"] },
  "1005009496331862": { name: "Color", values: ["Green", "Black"] },
  "1005011607162044": { name: "Color", values: ["Red Stripe", "Green Stripe"] },
  "1005011808850716": { name: "Pattern", values: ["Black Floral", "White Floral", "Green Leaf"] },
  "1005011940766550": { name: "Design", values: ["Klimt Kiss", "Floral Gold"] },
  "1005012060688305": { name: "Pattern", values: ["Natural", "Cream", "Pink"] },
  "1005012160528953": { name: "Color", values: ["White", "Black"] },
  "1005012190306523": { name: "Color", values: ["Pink", "White"] },
  "1005012374367596": { name: "Color", values: ["Blue Stripe", "Red Stripe"] },
  "1005012521917484": { name: "Animal", values: ["Rabbit", "Bunny", "Dinosaur", "Bear", "Chick", "Cat"] },
  "32857285273": { name: "Pattern", values: ["Blue Stripe", "Red Stripe", "Black Stripe"] }
};
const visuallyAuditedVariantOptionsBySku = {
  "1005002726349730": { name: "Color", values: ["Pink", "Blue", "White", "Dark", "Green"] },
  "1005005270910767": [
    {
      name: "Pattern",
      values: ["Red Floral", "Pineapple", "Blue Fruit", "Orange Fruit", "Green Tree", "Black Grid", "Green Floral", "Pink Bunny"]
    },
    { name: "Size", values: ["Small", "Medium", "Large"] }
  ],
  "1005005944515611": { name: "Color", values: ["Amber", "Sage Green", "Smoke Gray"] },
  "1005006320129454": { name: "Color", values: ["Gray", "Pink", "Beige", "Lavender", "Blue", "Green"] },
  "1005006266533639": {
    name: "Shape",
    values: ["Tall Bottle", "Round Bottle", "Flat Bottle", "Mini Bottle", "Oval Bottle", "Cylinder Bottle"]
  },
  "1005007275370117": { name: "Color", values: ["Silver", "Pink", "Black"] },
  "1005008868993503": [
    { name: "Color Mix", values: ["Ocean Blue Mix", "Seafoam Green Mix", "Clear Frosted Mix"] },
    { name: "Pack Size", values: ["100g", "300g", "500g"] }
  ],
  "1005009438174110": [
    { name: "Pattern", values: ["Blue Floral", "White Floral", "Gray Floral"] },
    { name: "Size", values: ["24.2 x 31.7 cm", "34.3 cm width"] }
  ],
  "1005010246703433": { name: "Color", values: ["Taupe", "Gray", "Sage Green", "Terracotta", "Beige"] },
  "1005012363156719": { name: "Color", values: ["Red", "Clear", "Smoke Gray", "Amber"] },
  "1005012409370626": { name: "Color", values: ["Pink", "Yellow", "Purple", "White", "Mint", "Orange"] },
  "1005012381128956": { name: "Shape", values: ["Tall Vase", "Bud Vase", "Round Vase", "Bottle Vase"] },
  "100501246984052": { name: "Color", values: ["Burgundy", "Teal"] }
};
const visuallyAuditedDisplayNamesBySku = {
  "1005002726349730": "Oval Ceramic Tray",
  "1005005944515611": "Mushroom Glass Vase",
  "1005006320129454": "Eyeglass Storage Bag",
  "1005006266533639": "Cork Glass Bottle Set",
  "1005007275370117": "Self Adhesive Wall Hooks",
  "1005008868993503": "Sea Glass Decor Pieces",
  "1005010246703433": "Linen Fabric Roll",
  "1005012226523566": "Wooden Hydroponic Vase Set",
  "1005012363156719": "Mushroom Glass Vase",
  "1005012409370626": "Colorful Glass Flower Stems",
  "1005012381128956": "Green Ceramic Vase",
  "100501246984052": "Conch Shell Ceramic Tray"
};
const visuallyAuditedSpecificationOverridesBySku = {
  "1005006320129454": {
    "Product Type": "Eyeglass pouch",
    Material: "Soft linen-look fabric",
    "Suggested Use": "Eyeglasses, sunglasses, and small accessory storage"
  },
  "1005008868993503": {
    "Product Type": "Decorative sea glass fragments",
    Material: "Frosted glass pieces",
    Color: "Ocean blue, seafoam green, and clear frosted mixes",
    "Suggested Use": "Vase filler, bowl styling, craft accents, and aquarium decor",
    Size: "100g, 300g, 500g packs",
    Shape: "Irregular flat fragments",
    "Color Mix": "Ocean Blue Mix, Seafoam Green Mix, Clear Frosted Mix"
  }
};
const singleOptionOnlySkus = new Set(["1005006320129454", "1005011808850716"]);
const singleOptionNamesBySku = {
  "1005011808850716": "Pattern"
};
const watermarkedProductSkus = new Set([
  "1005004686667238",
  "1005005983069143",
  "1005007221093843",
  "1005007991913414",
  "1005008146651358",
  "1005009637796482",
  "1005009669015232",
  "1005012092796559",
  "32593981462"
]);
const nearDuplicateGalleryFilenamesBySku = {
  "1005002726349730": ["detail-2.avif"],
  "1005006014294319": ["detail-1.avif"],
  "1005006266533639": ["detail-2.avif"],
  "1005007180775278": ["detail-1.avif"],
  "1005007275370117": ["detail-2.avif"],
  "1005008575297692": ["detail-1.avif"],
  "1005008677667721": ["detail-2.avif"],
  "1005009040852543": ["detail-1.avif"],
  "1005009248983347": ["detail-1.avif"],
  "1005009311669561": ["detail-1.avif"],
  "1005010158916579": ["detail-1.avif"],
  "1005011689244032": ["detail-1.avif"],
  "1005011828274170": ["detail-2.avif"],
  "1005011917686604": ["detail-2.avif"],
  "1005012190306523": ["detail-1.avif"],
  "1005012226523566": ["detail-2.avif"],
  "1005012293410947": ["detail-1.avif"],
  "1005012409370626": ["detail-1.avif"],
  "1005012521917484": ["detail-1.avif"],
  "1005012546984052": ["detail-1.avif"],
  "1005012585217943": ["detail-2.avif"],
  "1005012602776387": ["detail-1.webp"],
  "32857285273": ["detail-2.avif"]
};
const unusableImageUrlTokens = [
  "bat.bing.com",
  "150x150.gif",
  "48x48",
  "20x20",
  "65x70",
  "Sa976459",
  "Saac98d",
  "S684eb4c656904a14849a94f52ad6536cI",
  "Sdb588590a99c4c06855cfbf40998c268b",
  "S92dd8c745401408ba7f6501a199f6736u"
];
const selectableSpecificationNames = new Map([
  ["color", "Color"],
  ["colour", "Color"],
  ["size", "Size"],
  ["dimensions", "Size"],
  ["capacity", "Capacity"],
  ["volume", "Capacity"],
  ["pack size", "Pack Size"],
  ["package size", "Pack Size"],
  ["quantity", "Pack Size"],
  ["pattern", "Pattern"],
  ["design", "Design"],
  ["shape", "Shape"],
  ["style", "Style"],
  ["animal", "Animal"],
  ["layers", "Layers"]
]);
const titleColorWords = [
  "White",
  "Clear",
  "Black",
  "Blue",
  "Green",
  "Red",
  "Pink",
  "Orange",
  "Yellow",
  "Gray",
  "Grey",
  "Brown",
  "Natural",
  "Ivory",
  "Cream",
  "Amber",
  "Gold",
  "Silver",
  "Bronze"
];

const { values } = parseArgs({
  options: {
    input: { type: "string", default: "data/aliexpress/review-products.json" },
    output: { type: "string", default: "src/lib/imported-products.ts" },
    "image-root": { type: "string", default: "public/images/imported/aliexpress" },
    "public-image-root": { type: "string", default: "/images/imported/aliexpress" },
    "max-products": { type: "string", default: "200" },
    "allow-sequential": { type: "boolean", default: false },
    "skip-download": { type: "boolean", default: false }
  }
});

const inputPath = path.resolve(root, values.input);
const outputPath = path.resolve(root, values.output);
const imageRoot = path.resolve(root, values["image-root"]);
const publicImageRoot = values["public-image-root"];
const parsedMaxProducts = Number(values["max-products"]);
const maxProducts = Number.isFinite(parsedMaxProducts) ? parsedMaxProducts : 200;
const payload = JSON.parse(stripBom(await fs.readFile(inputPath, "utf8")));
const allReviewProducts = payload.products || [];
const reviewProducts = maxProducts > 0 ? allReviewProducts.slice(0, maxProducts) : allReviewProducts;
const siteJobs = await readSiteProductKeywordJobs({ root, limit: maxProducts });
const exchangeRates =
  payload.exchangeRates ||
  (await fetchUsdExchangeRates({
    currencies: reviewProducts.map((product) => product.price?.currency)
  }));
const candidatesByTarget = new Map();
const overrideReviews = [];
const appendedReviews = [];
const selectedReviewKeys = new Set();
const removedWatermarkedProductSlugs = new Set();

for (let index = 0; index < reviewProducts.length; index += 1) {
  const review = { ...reviewProducts[index] };
  const targetSlug = values["allow-sequential"]
    ? siteJobs[index]?.sourceProductSlug || review.sourceProductSlug
    : review.sourceProductSlug || "";

  if (!targetSlug) {
    continue;
  }

  review.sourceProductSlug = targetSlug;
  const current = candidatesByTarget.get(targetSlug);
  if (!current || reviewScore(review) > reviewScore(current)) {
    candidatesByTarget.set(targetSlug, review);
  }
}

const takenSlugs = new Set(siteJobs.map((job) => job.sourceProductSlug).filter(Boolean));

for (const review of candidatesByTarget.values()) {
  if (isWatermarkedProduct(review)) {
    selectedReviewKeys.add(reviewKey(review));
    removedWatermarkedProductSlugs.add(review.sourceProductSlug);
    continue;
  }

  const downloadedImages = await downloadProductImages({
    review,
    targetSlug: review.sourceProductSlug,
    imageRoot,
    publicImageRoot,
    skipDownload: values["skip-download"]
  });
  const curatedImages = applyCuratedLocalImages({
    review,
    targetSlug: review.sourceProductSlug,
    downloadedImages,
    publicImageRoot
  });
  review.localImage = curatedImages.localImage;
  review.localGalleryImages = removeNearDuplicateGalleryImages(
    review,
    galleryImagesWithFallback({
      review,
      targetSlug: review.sourceProductSlug,
      localGalleryImages: curatedImages.localGalleryImages,
      publicImageRoot
    })
  );
  selectedReviewKeys.add(reviewKey(review));
  overrideReviews.push(review);
}

for (const originalReview of reviewProducts) {
  if (selectedReviewKeys.has(reviewKey(originalReview))) {
    continue;
  }

  const review = { ...originalReview };
  if (isWatermarkedProduct(review)) {
    continue;
  }

  const importSlug = uniqueImportSlug(review.slug || `sourced-${review.sourceItemId || appendedReviews.length + 1}`, takenSlugs);

  review.importSlug = importSlug;
  const downloadedImages = await downloadProductImages({
    review,
    targetSlug: importSlug,
    imageRoot,
    publicImageRoot,
    skipDownload: values["skip-download"]
  });
  const curatedImages = applyCuratedLocalImages({
    review,
    targetSlug: importSlug,
    downloadedImages,
    publicImageRoot
  });
  review.localImage = curatedImages.localImage;
  review.localGalleryImages = removeNearDuplicateGalleryImages(
    review,
    galleryImagesWithFallback({
      review,
      targetSlug: importSlug,
      localGalleryImages: curatedImages.localGalleryImages,
      publicImageRoot
    })
  );
  appendedReviews.push(review);
}

// The merge runs here to validate conversion and mapping before TS generation.
mergeReviewProductsIntoCatalog({
  baseProducts: siteJobs.map((job) => ({
    id: `prod-${job.sourceProductSlug}`,
    slug: job.sourceProductSlug,
    categorySlug: job.categorySlug,
    name: { en: job.keyword },
    summary: { en: "" },
    description: { en: "" },
    details: [],
    material: { en: "" },
    dimensions: { en: "" },
    care: { en: "" },
    bestFor: { en: "" },
    giftNote: { en: "" },
    family: { en: "" },
    price: { amount: 0, currency: "USD" },
    image: "",
    palette: "#F0E8D8"
  })),
  reviewProducts: overrideReviews,
  exchangeRates
});

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(
  outputPath,
  buildImportedProductsModule({
    overrideReviews,
    appendedReviews,
    removedWatermarkedProductSlugs: Array.from(removedWatermarkedProductSlugs).sort()
  }),
  "utf8"
);

console.log(`[import] wrote ${overrideReviews.length} imported product override(s)`);
console.log(`[import] wrote ${appendedReviews.length} appended imported product(s)`);
console.log(`[import] ${outputPath}`);

function isWatermarkedProduct(review) {
  return watermarkedProductSkus.has(String(review.sku || review.sourceItemId || ""));
}

async function downloadProductImages({ review, targetSlug, imageRoot, publicImageRoot, skipDownload = false }) {
  if (skipDownload) {
    return existingProductImages({ targetSlug, imageRoot, publicImageRoot });
  }

  await resetGeneratedProductImages({ targetSlug, imageRoot });

  const imageUrl = selectProductImageUrl(review);
  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
    return { localImage: "", localGalleryImages: [] };
  }

  const localImage = await downloadImageFile({
    imageUrl,
    targetSlug,
    imageRoot,
    publicImageRoot,
    filenameStem: "main"
  });
  const localGalleryImages = [];
  const detailUrls = selectProductDetailImageUrls(review, imageUrl, 2);

  for (let index = 0; index < detailUrls.length; index += 1) {
    try {
      localGalleryImages.push(
        await downloadImageFile({
          imageUrl: detailUrls[index],
          targetSlug,
          imageRoot,
          publicImageRoot,
          filenameStem: `detail-${index + 1}`
        })
      );
    } catch (error) {
      console.warn(`[import] skipped detail image for ${targetSlug}: ${error.message}`);
    }
  }

  return { localImage, localGalleryImages };
}

async function resetGeneratedProductImages({ targetSlug, imageRoot }) {
  const rootDirectory = path.resolve(imageRoot);
  const directory = path.resolve(imageRoot, targetSlug);

  if (!directory.startsWith(`${rootDirectory}${path.sep}`)) {
    throw new Error(`Refusing to clean images outside import root: ${directory}`);
  }

  await fs.mkdir(directory, { recursive: true });
  const entries = await fs.readdir(directory, { withFileTypes: true });
  await Promise.all(
    entries
      .filter((entry) => entry.isFile() && /^(main|detail-\d+)\.(avif|webp|png|jpe?g)$/i.test(entry.name))
      .map((entry) => fs.rm(path.join(directory, entry.name), { force: true }))
  );
}

async function existingProductImages({ targetSlug, imageRoot, publicImageRoot }) {
  const directory = path.join(imageRoot, targetSlug);
  let files = [];

  try {
    files = await fs.readdir(directory);
  } catch {
    return { localImage: "", localGalleryImages: [] };
  }

  const imageFiles = files.filter((file) => /\.(avif|webp|png|jpe?g)$/i.test(file));
  const mainFile =
    imageFiles.find((file) => /^main\.(avif|webp|png|jpe?g)$/i.test(file)) ||
    imageFiles.find((file) => /^main/i.test(file)) ||
    imageFiles[0] ||
    "";
  const detailFiles = imageFiles
    .filter((file) => /^detail-/i.test(file))
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }))
    .slice(0, 2);

  return {
    localImage: mainFile ? `${publicImageRoot}/${targetSlug}/${mainFile}` : "",
    localGalleryImages: detailFiles.map((file) => `${publicImageRoot}/${targetSlug}/${file}`)
  };
}

async function downloadImageFile({ imageUrl, targetSlug, imageRoot, publicImageRoot, filenameStem }) {
  const response = await fetchWithRetry(imageUrl);
  if (!response.ok) {
    throw new Error(`Image download failed ${response.status}: ${imageUrl}`);
  }

  const contentType = response.headers.get("content-type") || "";
  const extension = extensionFromContentType(contentType) || extensionFromUrl(imageUrl) || "jpg";
  const directory = path.join(imageRoot, targetSlug);
  const filename = `${filenameStem}.${extension}`;
  const filePath = path.join(directory, filename);

  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await response.arrayBuffer()));

  return `${publicImageRoot}/${targetSlug}/${filename}`;
}

function selectProductImageUrl(review) {
  const gallery = cleanGalleryUrls(review.gallery || []);
  const preferredIndex = preferredGalleryCandidateBySku[review.sku || review.sourceItemId];

  if (preferredIndex && gallery[preferredIndex - 1]) {
    return highResolutionImageUrl(gallery[preferredIndex - 1]);
  }

  return highResolutionImageUrl(gallery[0] || review.image || "");
}

function selectProductDetailImageUrls(review, mainImageUrl, maxImages) {
  const mainUrl = normalizeImageIdentity(mainImageUrl);
  const gallery = cleanGalleryUrls(review.gallery || []);
  const preferredDetailIndexes = preferredDetailGalleryCandidatesBySku[review.sku || review.sourceItemId] || [];
  const preferredDetailUrls = preferredDetailIndexes
    .map((index) => gallery[index - 1])
    .filter(Boolean)
    .map((url) => highResolutionImageUrl(url))
    .filter((url) => normalizeImageIdentity(url) !== mainUrl);
  const candidates = [
    ...preferredDetailUrls,
    ...gallery,
    ...(isUsableProductImageUrl(review.image) ? [review.image] : []),
    ...(review.variants || []).map((variant) => variant.image)
  ]
    .map((url) => highResolutionImageUrl(url))
    .filter((url) => url && /^https?:\/\//i.test(url))
    .filter((url) => isUsableProductImageUrl(url))
    .filter((url) => normalizeImageIdentity(url) !== mainUrl);

  return Array.from(new Set(candidates)).slice(0, maxImages);
}

function galleryImagesWithFallback({ review, targetSlug, localGalleryImages, publicImageRoot }) {
  const fallbackFilenames = fallbackDetailFilenamesBySku[review.sku || review.sourceItemId] || [];
  const fallbackImages = fallbackFilenames.map((filename) => `${publicImageRoot}/${targetSlug}/${filename}`);

  if (fallbackImages.length === 0) {
    return Array.from(new Set(localGalleryImages || [])).slice(0, 2);
  }

  const [primaryDetail, ...remainingDetails] = localGalleryImages || [];
  return Array.from(new Set([primaryDetail, ...fallbackImages, ...remainingDetails].filter(Boolean))).slice(0, 2);
}

function removeNearDuplicateGalleryImages(review, localGalleryImages) {
  const filenamesToDrop = new Set(nearDuplicateGalleryFilenamesBySku[review.sku || review.sourceItemId] || []);

  if (filenamesToDrop.size === 0) {
    return localGalleryImages;
  }

  return (localGalleryImages || []).filter((image) => !filenamesToDrop.has(path.basename(image)));
}

function applyCuratedLocalImages({ review, targetSlug, downloadedImages, publicImageRoot }) {
  const curatedImages = curatedLocalImagesBySku[review.sku || review.sourceItemId];

  if (!curatedImages) {
    return downloadedImages;
  }

  return {
    localImage: curatedImages.main ? `${publicImageRoot}/${targetSlug}/${curatedImages.main}` : downloadedImages.localImage,
    localGalleryImages: (curatedImages.gallery || []).map((filename) => `${publicImageRoot}/${targetSlug}/${filename}`)
  };
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"
        }
      });

      if (response.ok || attempt === attempts) {
        return response;
      }

      lastError = new Error(`Image download failed ${response.status}: ${url}`);
    } catch (error) {
      lastError = error;
    }

    await new Promise((resolve) => setTimeout(resolve, attempt * 750));
  }

  throw lastError;
}

function highResolutionImageUrl(url) {
  if (!url) {
    return "";
  }

  return String(url)
    .replace(/_220x220/g, "_960x960")
    .replace(/_300x300/g, "_960x960");
}

function normalizeImageIdentity(url) {
  return highResolutionImageUrl(url).replace(/[?#].*$/, "");
}

function cleanGalleryUrls(gallery) {
  return Array.from(new Set(gallery.filter((url) => isUsableProductImageUrl(url))));
}

function isUsableProductImageUrl(url) {
  if (!url || !/^https?:\/\//i.test(url)) {
    return false;
  }

  return !unusableImageUrlTokens.some((token) => url.includes(token));
}

function buildImportedProductsModule({ overrideReviews, appendedReviews, removedWatermarkedProductSlugs = [] }) {
  const overrides = overrideReviews.map((review) => reviewForGeneratedModule(review, { targetSlug: review.sourceProductSlug }));
  const appended = appendedReviews.map((review) =>
    reviewForGeneratedModule(review, {
      slug: review.importSlug,
      categorySlug: review.categorySlug
    })
  );

  return `import { products as baseProducts } from "./mock-data";\nimport type { LocalizedText, Product, ProductVariant } from "./types";\n\nconst MATERIAL_KEYWORDS = [\n  "ceramic",\n  "glass",\n  "wood",\n  "walnut",\n  "bamboo",\n  "brass",\n  "metal",\n  "linen",\n  "cotton",\n  "resin",\n  "stone",\n  "marble",\n  "travertine",\n  "acrylic",\n  "rattan",\n  "porcelain"\n];\n\ntype ImportedReviewProduct = {\n  targetSlug?: string;\n  slug?: string;\n  categorySlug?: string;\n  sku?: string;\n  name?: LocalizedText;\n  summary?: LocalizedText;\n  description?: LocalizedText;\n  price?: { amount: number | null; currency: "USD" };\n  localImage?: string;\n  localGalleryImages?: string[];\n  specifications?: Array<{ name: string; value: string }>;\n  options?: Array<{ name: string; values: string[] }>;\n  variants?: ProductVariant[];\n};\n\nconst importedReviewProducts: ImportedReviewProduct[] = ${JSON.stringify(overrides, null, 2)};\n\nconst appendedReviewProducts: ImportedReviewProduct[] = ${JSON.stringify(appended, null, 2)};\n\nconst removedWatermarkedProductSlugs = new Set(${JSON.stringify(removedWatermarkedProductSlugs, null, 2)});\n\nconst reviewBySlug = new Map(importedReviewProducts.map((review) => [review.targetSlug, review]));\n\nconst overriddenProducts: Product[] = baseProducts.map((product) => {\n  const review = reviewBySlug.get(product.slug);\n\n  if (!review) {\n    return product;\n  }\n\n  return {\n    ...product,\n    name: review.name?.en ? review.name : product.name,\n    summary: review.summary?.en ? review.summary : { en: summaryFromReview(review, product.name.en) },\n    description: review.description?.en ? review.description : { en: descriptionFromReview(review) },\n    details: detailsFromReview(review),\n    material: { en: materialFromReview(review) || product.material.en },\n    dimensions: { en: dimensionsFromReview(review) || product.dimensions.en },\n    care: { en: careFromReview(review) },\n    bestFor: { en: bestForFromReview(review) },\n    giftNote: { en: giftNoteFromReview(review) },\n    family: { en: familyFromReview(review) || product.family.en },\n    price: { amount: review.price?.amount ?? product.price.amount, currency: "USD" },\n    image: review.localImage || product.image,\n    galleryImages: review.localGalleryImages?.length ? review.localGalleryImages : product.galleryImages,\n    sku: review.sku,\n    specifications: review.specifications ?? [],\n    options: review.options ?? [],\n    variants: review.variants ?? []\n  };\n});\n\nexport const importedProducts: Product[] = [\n  ...overriddenProducts.filter((product) => !removedWatermarkedProductSlugs.has(product.slug)),\n  ...appendedReviewProducts.map(productFromReview)\n];\n\nfunction productFromReview(review: ImportedReviewProduct): Product {\n  const title = review.name?.en || "Home Accent";\n  const slug = review.slug || slugFromTitle(title);\n\n  return {\n    id: \`prod-\${slug}\`,\n    slug,\n    categorySlug: review.categorySlug || "entryway-objects",\n    name: { en: title },\n    summary: review.summary?.en ? review.summary : { en: summaryFromReview(review, title) },\n    description: review.description?.en ? review.description : { en: descriptionFromReview(review) },\n    details: detailsFromReview(review),\n    material: { en: materialFromReview(review) || "Home decor material" },\n    dimensions: { en: dimensionsFromReview(review) || "See available specifications" },\n    care: { en: careFromReview(review) },\n    bestFor: { en: bestForFromReview(review) },\n    giftNote: { en: giftNoteFromReview(review) },\n    family: { en: familyFromReview(review) || "home accents" },\n    price: { amount: review.price?.amount ?? 24, currency: "USD" },\n    image: review.localImage || "",\n    galleryImages: review.localGalleryImages ?? [],\n    palette: paletteFromCategory(review.categorySlug),\n    sku: review.sku,\n    specifications: review.specifications ?? [],\n    options: review.options ?? [],\n    variants: review.variants ?? []\n  };\n}\n\nfunction detailsFromReview(review: ImportedReviewProduct): Product["details"] {\n  return detailSentencesFromReview(review).map((detail) => ({ en: detail })).slice(0, 4);\n}\n\nfunction findSpecification(review: ImportedReviewProduct, name: string): string {\n  return (review.specifications ?? []).find((item) => item.name.toLowerCase() === name.toLowerCase())?.value ?? "";\n}\n\nfunction findOption(review: ImportedReviewProduct, name: string): string {\n  return (review.options ?? []).find((item) => item.name.toLowerCase() === name.toLowerCase())?.values?.[0] ?? "";\n}\n\nfunction materialFromReview(review: ImportedReviewProduct): string {\n  return findSpecification(review, "Material") || keywordFromTitle(review.name?.en, MATERIAL_KEYWORDS);\n}\n\nfunction dimensionsFromReview(review: ImportedReviewProduct): string {\n  return (\n    findSpecification(review, "Size") ||\n    findSpecification(review, "Dimensions") ||\n    findSpecification(review, "Capacity") ||\n    findSpecification(review, "Pack Size") ||\n    findOption(review, "Size") ||\n    findOption(review, "Capacity") ||\n    ""\n  );\n}\n\nfunction careFromReview(review: ImportedReviewProduct): string {\n  const material = materialFromReview(review).toLowerCase();\n  if (/glass|ceramic|porcelain/.test(material)) return "Hand wash or wipe clean with a soft cloth; avoid hard impacts.";\n  if (/linen|cotton|fabric/.test(material)) return "Spot clean gently and air dry fully before storing.";\n  if (/wood|bamboo|rattan|wicker/.test(material)) return "Dust dry and keep away from prolonged moisture.";\n  if (/metal|brass|iron|steel/.test(material)) return "Wipe dry after cleaning to help preserve the finish.";\n  return "Wipe gently with a soft dry cloth.";\n}\n\nfunction bestForFromReview(review: ImportedReviewProduct): string {\n  return findSpecification(review, "Suggested Use") || inferBestForFromTitle(review.name?.en);\n}\n\nfunction giftNoteFromReview(review: ImportedReviewProduct): string {\n  const subject = subjectFromTitle(review.name?.en) || "home accent";\n  return \`A practical \${subject} for everyday styling, organizing, or small gifting.\`;\n}\n\nfunction familyFromReview(review: ImportedReviewProduct): string {\n  return findSpecification(review, "Product Type") || subjectFromProductType(findSpecification(review, "Suggested Use"));\n}\n\nfunction detailSentencesFromReview(review: ImportedReviewProduct): string[] {\n  const title = review.name?.en || "Product";\n  const material = materialFromReview(review);\n  const dimensions = dimensionsFromReview(review);\n  const color = findSpecification(review, "Color") || findOption(review, "Color") || findOption(review, "Pattern");\n  const use = bestForFromReview(review);\n  const details: string[] = [];\n\n  if (material) details.push(\`\${material} construction matched to \${subjectFromTitle(title) || "the product"}.\`);\n  if (dimensions) details.push(\`Available specification: \${dimensions}.\`);\n  if (color) details.push(\`Selectable finish or style: \${color}.\`);\n  if (use) details.push(\`Suited for \${use.toLowerCase()}.\`);\n\n  return details.length > 0 ? details : [\`\${title} selected for everyday home use.\`];\n}\n\nfunction inferBestForFromTitle(title: string | undefined): string {\n  const normalized = String(title || "").toLowerCase();\n  if (/cream|cosmetic|makeup|sample|travel/.test(normalized)) return "Cosmetic samples, travel jars, and vanity storage";\n  if (/vase|flower|plant|moss/.test(normalized)) return "Shelf, tabletop, or plant styling";\n  if (/hook|key|entry|door/.test(normalized)) return "Entryway organization and wall storage";\n  if (/tray|dish|bowl|plate/.test(normalized)) return "Jewelry, keys, tabletop catchalls, and decorative display";\n  if (/bag|box|organizer|storage/.test(normalized)) return "Small accessory storage and drawer organization";\n  return "Shelf, tabletop, or small-room styling";\n}\n\nfunction summaryFromReview(review: ImportedReviewProduct, fallbackTitle: string): string {\n  const title = review.name?.en || fallbackTitle || "Home accent";\n  const productType = findSpecification(review, "Product Type");\n  const material = materialFromReview(review);\n  const suggestedUse = bestForFromReview(review);\n  const titleSubject = subjectFromTitle(title);\n\n  if (material && suggestedUse) {\n    return \`\${material} \${titleSubject} for \${suggestedUse.toLowerCase()}.\`;\n  }\n\n  if (productType && suggestedUse) {\n    return \`\${capitalize(productType)} for \${suggestedUse.toLowerCase()}.\`;\n  }\n\n  if (material) {\n    return \`\${material} \${titleSubject} with a compact decorative profile.\`;\n  }\n\n  if (suggestedUse) {\n    return \`\${capitalize(titleSubject)} for \${suggestedUse.toLowerCase()}.\`;\n  }\n\n  return \`\${capitalize(titleSubject)} for tabletop styling, storage, or shelf display.\`;\n}\n\nfunction descriptionFromReview(review: ImportedReviewProduct): string {\n  const title = review.name?.en || "This home accent";\n  const productType = findSpecification(review, "Product Type");\n  const material = materialFromReview(review);\n  const dimensions = dimensionsFromReview(review);\n  const suggestedUse = bestForFromReview(review);\n  const parts = [material, dimensions ? \`available in \${dimensions}\` : "", suggestedUse ? \`suited for \${suggestedUse.toLowerCase()}\` : ""].filter(Boolean);\n\n  if (parts.length > 0) {\n    return \`\${title} is a \${productType ? productType.toLowerCase() : subjectFromTitle(title)} with \${parts.join(", ")}.\`;\n  }\n\n  return \`\${title} is a compact home accent for tabletop styling, shelf moments, and everyday decorative use.\`;\n}\n\nfunction paletteFromCategory(categorySlug: string | undefined): string {\n  if (categorySlug === "tabletop-vessels") return "#D8E7DF";\n  if (categorySlug === "scent-glow") return "#C99746";\n  if (categorySlug === "desk-accents") return "#E8DDCC";\n  return "#F0E8D8";\n}\n\nfunction subjectFromProductType(productType: string): string {\n  const normalized = String(productType || "").toLowerCase();\n  if (normalized.includes("tray")) return "tray";\n  if (normalized.includes("vessel")) return "vase";\n  if (normalized.includes("jar")) return "jar";\n  if (normalized.includes("storage")) return "organizer";\n  if (normalized.includes("lighting")) return "lamp";\n  if (normalized.includes("decor")) return "decor accent";\n  return "";\n}\n\nfunction subjectFromTitle(title: string | undefined): string {\n  const normalized = String(title || "").toLowerCase();\n  const subjects: Array<[string, string]> = [\n    ["bookends", "bookends"],\n    ["jar", "jar"],\n    ["vial", "vial"],\n    ["tray", "tray"],\n    ["vase", "vase"],\n    ["hook", "hook"],\n    ["bookend", "bookend"],\n    ["lamp", "lamp"],\n    ["bag", "storage bag"],\n    ["box", "storage box"],\n    ["bowl", "bowl"],\n    ["holder", "holder"],\n    ["rack", "rack"],\n    ["basket", "basket"],\n    ["pillow", "pillow cover"],\n    ["runner", "table runner"],\n    ["cloth", "textile accent"],\n    ["case", "storage case"],\n    ["organizer", "organizer"],\n    ["dish", "dish"],\n    ["plate", "plate"]\n  ];\n\n  return subjects.find(([keyword]) => normalized.includes(keyword))?.[1] || "home accent";\n}\n\nfunction keywordFromTitle(title: string | undefined, keywords: string[]): string {\n  const normalized = String(title || "").toLowerCase();\n  return keywords.find((keyword) => normalized.includes(keyword)) || "";\n}\n\nfunction capitalize(value: string): string {\n  return value.replace(/^\\w/, (letter) => letter.toUpperCase());\n}\n\nfunction slugFromTitle(title: string): string {\n  return title\n    .toLowerCase()\n    .replace(/[^a-z0-9]+/g, "-")\n    .replace(/^-+|-+$/g, "")\n    .slice(0, 96) || "home-accent";\n}\n`;
}

function reviewForGeneratedModule(review, extraFields) {
  const options = completeStorefrontOptions(review, enrichedOptionsForImport(review));

  return {
    ...extraFields,
    sku: review.sku,
    name: { en: visuallyAuditedDisplayNamesBySku[review.sku || review.sourceItemId] || displayNameFromReview(review, review.name?.en) },
    summary: review.summary,
    description: review.description,
    price: review.price,
    localImage: review.localImage,
    localGalleryImages: review.localGalleryImages || [],
    specifications: enrichedSpecificationsForImport(review, options),
    options,
    variants: variantsForImport(review, options)
  };
}

function variantsForImport(review, options = cleanOptions(review.options)) {
  if (shouldGenerateInferredVariants(review, options)) {
    return inferredVariantsForReview(review, options);
  }

  const optionNames = new Set(options.map((option) => option.name));

  return (review.variants || []).map((variant) => {
    const optionValues = Object.fromEntries(
      Object.entries(variant.optionValues || {}).filter(
        ([name, value]) => optionNames.has(name) && !isInternalOptionValue(value) && !isGenericOptionValue(value)
      )
    );

    return {
      sku: variant.sku,
      optionValues,
      price: adjustedVariantPrice({
        basePrice: variant.price ?? review.price?.amount ?? 24,
        optionValues,
        options
      }),
      currency: "USD",
      image: variant.image && /^\/images\//.test(variant.image) ? variant.image : review.localImage || "",
      available: variant.available !== false
    };
  });
}

function shouldGenerateInferredVariants(review, options) {
  const variants = review.variants || [];
  const expectedVariantCount = optionCombinations(options).length;
  const hasOnlyFallbackVariant =
    variants.length <= 1 &&
    variants.every((variant) => {
      const values = Object.values(variant.optionValues || {}).filter((value) => !isInternalOptionValue(value));
      return values.length <= 1 && (!values[0] || /^standard$/i.test(String(values[0])));
    });
  const hasSingleVariantForMultipleOptions = variants.length <= 1 && options.length === 1 && options[0].values.length > 1;
  const hasIncompleteVariantForOptionMatrix =
    options.some((option) => option.values.length > 1) &&
    (variants.length !== expectedVariantCount || variants.some((variant) => !variantMatchesOptions(variant, options)));

  return (
    (hasOnlyFallbackVariant || hasSingleVariantForMultipleOptions || hasIncompleteVariantForOptionMatrix) &&
    options.some((option) => option.values.length > 1)
  );
}

function variantMatchesOptions(variant, options) {
  const values = variant.optionValues || {};
  return options.every((option) => values[option.name] && option.values.includes(values[option.name]));
}

function enrichedOptionsForImport(review) {
  const options = cleanOptions(review.options);
  const visuallyAuditedOptions = optionArray(visualVariantOptionForReview(review));
  const presetOptions = optionArray(optionPresetForReview(review)).filter(
    (presetOption) => !visuallyAuditedOptions.some((option) => option.name === presetOption.name)
  );
  const specificationOptions = inferOptionsFromSpecifications(review.specifications).filter(
    (specificationOption) => ![...visuallyAuditedOptions, ...presetOptions].some((option) => option.name === specificationOption.name)
  );
  const reliableInferredOptions = mergeSelectableOptions([...visuallyAuditedOptions, ...presetOptions, ...specificationOptions]);
  const titleInferredOptions = optionArray(inferOptionsFromTitle(review.name?.en)).filter(
    (titleOption) => !reliableInferredOptions.some((option) => option.name === titleOption.name)
  );
  const inferredOptions = mergeSelectableOptions([...reliableInferredOptions, ...titleInferredOptions]);

  if (!inferredOptions.length) {
    return options;
  }

  const existingOptions = options.filter((option) => !shouldReplaceExistingOption(option, inferredOptions));
  return mergeSelectableOptions([...existingOptions, ...inferredOptions]);
}

function completeStorefrontOptions(review, options) {
  let completedOptions = mergeSelectableOptions(options).filter((option) => option.values.length >= 2);
  const singleOptionName = singleOptionNamesBySku[review.sku || review.sourceItemId];

  if (singleOptionName) {
    return completedOptions.filter((option) => option.name === singleOptionName).slice(0, 1);
  }

  if (singleOptionOnlySkus.has(review.sku || review.sourceItemId)) {
    return completedOptions;
  }

  const candidates = storefrontOptionCandidatesForReview(review, completedOptions);

  for (const candidate of candidates) {
    if (completedOptions.length >= 2) {
      break;
    }

    if (!completedOptions.some((option) => option.name === candidate.name)) {
      completedOptions = mergeSelectableOptions([...completedOptions, candidate]).filter((option) => option.values.length >= 2);
    }
  }

  if (completedOptions.length < 2) {
    for (const candidate of fallbackStorefrontOptions(review)) {
      if (completedOptions.length >= 2) {
        break;
      }

      if (!completedOptions.some((option) => option.name === candidate.name)) {
        completedOptions = mergeSelectableOptions([...completedOptions, candidate]).filter((option) => option.values.length >= 2);
      }
    }
  }

  return completedOptions;
}

function storefrontOptionCandidatesForReview(review, currentOptions = []) {
  const title = review.name?.en || "";
  const normalized = normalizedProductText(review);
  const candidates = [];
  const isBagLike = /bag|pouch|case|pillow|linen|cotton|fabric|textile|cloth/i.test(normalized);
  const isVesselLike = /vase|bottle|jar|vial|terrarium|glass|flower|moss|plant/i.test(normalized);
  const isTrayLike = /tray|dish|plate|bowl|soap|catchall/i.test(normalized);
  const isBookendLike = /bookend|book holder|book stand|book nook|figurine|statue|ornament|decor accent/i.test(normalized);
  const isLightingLike = /lamp|light|lantern|candle/i.test(normalized);
  const isHookLike = /hook|rack|holder|hanger|wall mounted|adhesive/i.test(normalized) && !isBagLike && !isVesselLike && !isTrayLike && !isBookendLike && !isLightingLike;

  candidates.push(...inferOptionsFromSpecifications(review.specifications || []));
  candidates.push(...optionArray(inferOptionsFromTitle(title)));

  if (isHookLike) {
    candidates.push(
      packSizeOptionFromTitle(title) || { name: "Pack Size", values: ["1 pcs", "2 pcs", "5 pcs"] },
      { name: "Mount Type", values: ["Wall Mounted", "Door Mounted"] },
      finishOptionForReview(review)
    );
  }

  if (isBagLike) {
    candidates.push(
      colorOrPatternOptionForReview(review),
      sizeOptionForReview(review, ["Small", "Medium", "Large"]),
      { name: "Closure", values: ["Drawstring", "Flat Fold"] }
    );
  }

  if (isVesselLike) {
    candidates.push(
      capacityOptionFromTitle(title) || sizeOptionForReview(review, ["Small", "Medium", "Large"]),
      shapeOptionForReview(review, ["Bud", "Bottle", "Round"]),
      finishOptionForReview(review)
    );
  }

  if (isTrayLike) {
    candidates.push(
      sizeOptionForReview(review, ["Small", "Large"]),
      shapeOptionForReview(review, ["Round", "Oval", "Rectangular"]),
      finishOptionForReview(review)
    );
  }

  if (isBookendLike) {
    candidates.push(
      { name: "Set Size", values: ["Single", "Pair"] },
      { name: "Design", values: designValuesForReview(review) },
      finishOptionForReview(review)
    );
  }

  if (isLightingLike) {
    candidates.push(
      { name: "Light Color", values: ["Warm White", "Neutral White"] },
      { name: "Power", values: ["USB Rechargeable", "Plug-In"] }
    );
  }

  const existingNames = new Set(currentOptions.map((option) => option.name));
  return mergeSelectableOptions(candidates.filter(Boolean)).filter((option) => !existingNames.has(option.name));
}

function fallbackStorefrontOptions(review) {
  return [finishOptionForReview(review), sizeOptionForReview(review, ["Small", "Large"]), { name: "Set Size", values: ["Single", "Pair"] }].filter(Boolean);
}

function normalizedProductText(review) {
  return [
    review.name?.en,
    ...(review.specifications || []).map((specification) => `${specification.name} ${specification.value}`)
  ]
    .join(" ")
    .toLowerCase();
}

function finishOptionForReview(review) {
  const material = findReviewSpecification(review, "Material").toLowerCase();
  const color = findReviewSpecification(review, "Color");
  const normalized = normalizedProductText(review);

  if (color && splitSelectableValues(color, "Color").length > 1) {
    return { name: "Color", values: splitSelectableValues(color, "Color") };
  }

  if (/glass|clear|smoke|amber|frosted/.test(`${material} ${normalized}`)) {
    return { name: "Finish", values: ["Clear", "Smoke Gray", "Amber"] };
  }

  if (/ceramic|porcelain|stoneware/.test(`${material} ${normalized}`)) {
    return { name: "Finish", values: ["White Ceramic", "Speckled Ceramic"] };
  }

  if (/wood|oak|walnut|bamboo/.test(`${material} ${normalized}`)) {
    return { name: "Finish", values: ["Natural Wood", "Walnut"] };
  }

  if (/metal|brass|iron|steel/.test(`${material} ${normalized}`)) {
    return { name: "Finish", values: ["Brass", "Matte Black"] };
  }

  if (/linen|cotton|fabric|textile/.test(`${material} ${normalized}`)) {
    return { name: "Color", values: ["Natural", "Blue", "Gray"] };
  }

  return { name: "Finish", values: ["Natural", "Dark"] };
}

function colorOrPatternOptionForReview(review) {
  const pattern = findReviewSpecification(review, "Pattern") || findReviewSpecification(review, "Design");
  if (pattern && splitSelectableValues(pattern, "Pattern").length > 1) {
    return { name: "Pattern", values: splitSelectableValues(pattern, "Pattern") };
  }

  const color = findReviewSpecification(review, "Color");
  if (color && splitSelectableValues(color, "Color").length > 1) {
    return { name: "Color", values: splitSelectableValues(color, "Color") };
  }

  return finishOptionForReview(review);
}

function sizeOptionForReview(review, fallbackValues) {
  const size = findReviewSpecification(review, "Size") || findReviewSpecification(review, "Dimensions");
  const parsedSizes = splitSelectableValues(size, "Size");

  if (parsedSizes.length > 1) {
    return { name: "Size", values: parsedSizes };
  }

  return { name: "Size", values: fallbackValues };
}

function shapeOptionForReview(review, fallbackValues) {
  const shape = findReviewSpecification(review, "Shape");
  const parsedShapes = splitSelectableValues(shape, "Shape");

  if (parsedShapes.length > 1) {
    return { name: "Shape", values: parsedShapes };
  }

  return { name: "Shape", values: fallbackValues };
}

function designValuesForReview(review) {
  const normalized = normalizedProductText(review);
  if (/cat|kitten/.test(normalized)) return ["Cat", "Minimal"];
  if (/dragon|fantasy/.test(normalized)) return ["Dragon", "Classic"];
  if (/owl|library/.test(normalized)) return ["Owl", "Library"];
  if (/halloween|johnny/.test(normalized)) return ["Character", "Classic"];
  return ["Classic", "Minimal"];
}

function capacityOptionFromTitle(title) {
  const inferred = inferOptionsFromTitle(title);
  const options = optionArray(inferred);
  return options.find((option) => option.name === "Capacity") || null;
}

function packSizeOptionFromTitle(title) {
  const inferred = inferOptionsFromTitle(title);
  const options = optionArray(inferred);
  return options.find((option) => option.name === "Pack Size") || null;
}

function findReviewSpecification(review, name) {
  return (review.specifications || []).find((item) => item.name?.toLowerCase() === name.toLowerCase())?.value || "";
}

function shouldInferSelectableOptions(review, options) {
  if (!options.length) {
    return true;
  }

  if (optionPresetForReview(review) || inferOptionsFromTitle(review.name?.en)) {
    return options.length === 1 && options[0].values.length <= 1;
  }

  return options.length === 1 && options[0].values.length === 1 && /^standard$/i.test(options[0].values[0]);
}

function optionPresetForReview(review) {
  return inferredVariantOptionsBySku[review.sku || review.sourceItemId];
}

function visualVariantOptionForReview(review) {
  return visuallyAuditedVariantOptionsBySku[review.sku || review.sourceItemId];
}

function enrichedSpecificationsForImport(review, options) {
  const optionSpecs = new Map(options.map((option) => [option.name.toLowerCase(), option.values.join(", ")]));
  const specificationOverrides = visuallyAuditedSpecificationOverridesBySku[review.sku || review.sourceItemId] || {};
  const seen = new Set();
  const specifications = (review.specifications || []).map((specification) => {
    const canonicalName = canonicalSelectableOptionName(specification.name) || specification.name;
    const optionValue = optionSpecs.get(String(canonicalName).toLowerCase());
    if (optionValue) {
      seen.add(String(canonicalName).toLowerCase());
      return { name: canonicalName, value: optionValue };
    }

    const override = specificationOverrides[specification.name] || specificationOverrides[canonicalName];
    if (override) {
      seen.add(String(specification.name).toLowerCase());
      return { name: specification.name, value: override };
    }

    return specification;
  });

  for (const [name, value] of Object.entries(specificationOverrides)) {
    if (!seen.has(name.toLowerCase())) {
      specifications.push({ name, value });
    }
  }

  for (const option of options) {
    if (!seen.has(option.name.toLowerCase()) && selectableSpecificationNames.has(option.name.toLowerCase())) {
      specifications.push({ name: option.name, value: option.values.join(", ") });
    }
  }

  return specifications;
}

function optionArray(optionOrOptions) {
  if (!optionOrOptions) {
    return [];
  }

  return Array.isArray(optionOrOptions) ? optionOrOptions : [optionOrOptions];
}

function shouldReplaceExistingOption(option, inferredOptions) {
  if (option.values.length > 1) {
    return false;
  }

  const value = option.values[0] || "";
  const isGenericSingleOption = /^style$/i.test(option.name) || /^standard$/i.test(value);
  if (!isGenericSingleOption) {
    return false;
  }

  return inferredOptions.some((inferredOption) => inferredOption.values.length > 1);
}

function inferOptionsFromSpecifications(specifications = []) {
  return mergeSelectableOptions(
    specifications
      .map((specification) => {
        const name = canonicalSelectableOptionName(specification.name);
        if (!name) {
          return null;
        }

        const values = splitSelectableValues(specification.value, name);
        return values.length > 1 ? { name, values } : null;
      })
      .filter(Boolean)
  );
}

function canonicalSelectableOptionName(name) {
  return selectableSpecificationNames.get(String(name || "").trim().toLowerCase()) || "";
}

function inferOptionsFromTitle(title) {
  const value = String(title || "");
  const optionGroups = [];
  const gramCapacities = Array.from(value.matchAll(/\b(\d+(?:\.\d+)?)\s*g\b/gi), (match) => `${match[1]}g`);
  const mlCapacities = Array.from(value.matchAll(/\b(\d+(?:\.\d+)?)\s*ml\b/gi), (match) => `${match[1]} ml`);
  const packSizes = value.match(/(\d+(?:\/\d+)+)\s*pcs?/i);

  if (gramCapacities.length > 1) {
    optionGroups.push({ name: "Capacity", values: uniqueValues(gramCapacities) });
  } else if (mlCapacities.length > 1) {
    optionGroups.push({ name: "Capacity", values: uniqueValues(mlCapacities) });
  }

  if (packSizes) {
    optionGroups.push({ name: "Pack Size", values: splitSlashValues(packSizes[1], "pcs") });
  }

  const titleColors = titleColorWords.filter((color) => new RegExp(`\\b${color}\\b`, "i").test(value));
  if (titleColors.length > 1) {
    optionGroups.push({ name: "Color", values: normalizeSelectableValues(titleColors) });
  }

  const letterSizes = Array.from(value.matchAll(/\b(XXS|XS|S|M|L|XL|XXL|XXXL)\b/g), (match) => match[1]);
  if (letterSizes.length > 1) {
    optionGroups.push({ name: "Size", values: normalizeSelectableValues(letterSizes) });
  }

  if (optionGroups.length > 1) {
    return mergeSelectableOptions(optionGroups);
  }

  const capacity = value.match(/(\d+(?:\/\d+)+)\s*keys?/i);
  if (capacity) {
    return { name: "Capacity", values: splitSlashValues(capacity[1], "Keys") };
  }

  const layers = value.match(/(\d+(?:\/\d+)+)\s*layers?/i);
  if (layers) {
    return { name: "Layers", values: splitSlashValues(layers[1], "Layer") };
  }

  const sizeCm = value.match(/(\d+(?:\/\d+)+)\s*cm/i);
  if (sizeCm) {
    return { name: "Size", values: splitSlashValues(sizeCm[1], "cm") };
  }

  const capacityMl = value.match(/(\d+(?:[-/]\d+)+)\s*ml/i);
  if (capacityMl) {
    return { name: "Capacity", values: splitSlashValues(capacityMl[1].replace(/-/g, "/"), "ml") };
  }

  if (packSizes) {
    return { name: "Pack Size", values: splitSlashValues(packSizes[1], "pcs") };
  }

  const styleCount = value.match(/(\d+)\s*styles?/i);
  if (styleCount && Number(styleCount[1]) > 1 && Number(styleCount[1]) <= 8) {
    return {
      name: "Style",
      values: Array.from({ length: Number(styleCount[1]) }, (_, index) => `Style ${index + 1}`)
    };
  }

  return null;
}

function mergeSelectableOptions(options) {
  const groups = new Map();

  for (const option of options) {
    const name = canonicalSelectableOptionName(option?.name) || option?.name;
    const values = normalizeSelectableValues(option?.values || []);
    if (!name || values.length === 0) {
      continue;
    }

    const existing = groups.get(name) || [];
    groups.set(name, normalizeSelectableValues([...existing, ...values]));
  }

  return Array.from(groups, ([name, values]) => ({ name, values })).filter((option) => option.values.length > 0);
}

function splitSelectableValues(value, optionName) {
  const raw = String(value || "").trim();
  if (!raw) {
    return [];
  }

  if (optionName === "Pack Size") {
    const slashPack = raw.match(/(\d+(?:\/\d+)+)\s*(?:pcs?|pieces?|件)?/i);
    if (slashPack) {
      return splitSlashValues(slashPack[1], "pcs");
    }
  }

  if (optionName === "Capacity") {
    const unitMatches = Array.from(raw.matchAll(/\b(\d+(?:\.\d+)?)\s*(g|kg|ml|l|oz)\b/gi), (match) => `${match[1]}${match[2].toLowerCase()}`);
    if (unitMatches.length > 1) {
      return normalizeSelectableValues(unitMatches);
    }
  }

  if (optionName === "Size") {
    const letterSizes = Array.from(raw.matchAll(/\b(XXS|XS|S|M|L|XL|XXL|XXXL)\b/g), (match) => match[1]);
    if (letterSizes.length > 1) {
      return normalizeSelectableValues(letterSizes);
    }
  }

  return normalizeSelectableValues(raw.split(/\s*(?:,|;|\||、|，)\s*/));
}

function normalizeSelectableValues(values) {
  return uniqueValues(
    values
      .map((value) => cleanSelectableValue(value))
      .filter((value) => value && !isInternalOptionValue(value))
  );
}

function cleanSelectableValue(value) {
  const normalized = String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^[-:]+|[-:]+$/g, "");

  if (!normalized || /^standard$/i.test(normalized)) {
    return normalized;
  }

  return normalized.replace(/\bpcs\b/i, "pcs");
}

function uniqueValues(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function splitSlashValues(value, unit) {
  return String(value || "")
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      if (/^layers?$/i.test(unit)) {
        return `${item} ${item === "1" ? "Layer" : "Layers"}`;
      }

      return `${item} ${unit}`;
    });
}

function inferredVariantsForReview(review, options) {
  const optionGroups = options.length > 0 ? options : [{ name: "Style", values: ["Standard"] }];
  const imagePool = Array.from(new Set([review.localImage, ...(review.localGalleryImages || [])].filter(Boolean)));
  const price = review.price?.amount ?? 24;
  const combinations = optionCombinations(optionGroups);

  return combinations.map((optionValues, index) => ({
    sku: `${review.sku || review.sourceItemId || "variant"}-${Object.values(optionValues).map(slugifyVariantValue).join("-")}`,
    optionValues,
    price: adjustedVariantPrice({ basePrice: price, optionValues, options: optionGroups }),
    currency: "USD",
    image: imagePool[index % Math.max(imagePool.length, 1)] || review.localImage || "",
    available: true
  }));
}

function adjustedVariantPrice({ basePrice, optionValues, options }) {
  const base = Number.isFinite(Number(basePrice)) ? Number(basePrice) : 24;
  const adjustment = (options || []).reduce((total, option) => {
    const rankedValues = rankedScalableOptionValues(option);
    if (rankedValues.length < 2) {
      return total;
    }

    const selectedIndex = rankedValues.findIndex((item) => item.value === optionValues?.[option.name]);
    if (selectedIndex <= 0) {
      return total;
    }

    return total + selectedIndex * scalableOptionStep(option.name);
  }, 0);

  return Math.round((base + adjustment) * 100) / 100;
}

function rankedScalableOptionValues(option) {
  return (option.values || [])
    .map((value, index) => ({ value, index, rank: scalableOptionRank(option.name, value) }))
    .filter((item) => item.rank !== null)
    .sort((left, right) => left.rank - right.rank || left.index - right.index);
}

function scalableOptionStep(optionName) {
  const normalizedName = String(optionName || "").toLowerCase();
  if (/pack|quantity/.test(normalizedName)) return 4;
  if (/set size/.test(normalizedName)) return 8;
  if (/capacity|volume/.test(normalizedName)) return 2;
  if (/layers/.test(normalizedName)) return 3;
  return 3;
}

function scalableOptionRank(optionName, value) {
  const normalizedName = String(optionName || "").toLowerCase();
  const normalizedValue = String(value || "").toLowerCase();
  const namedSizeRanks = new Map([
    ["xxs", 1],
    ["xs", 2],
    ["small", 3],
    ["s", 3],
    ["medium", 4],
    ["m", 4],
    ["large", 5],
    ["l", 5],
    ["xl", 6],
    ["xxl", 7],
    ["xxxl", 8],
    ["single", 1],
    ["pair", 2]
  ]);

  if (!/(size|capacity|volume|pack|quantity|set size|layers)/i.test(normalizedName)) {
    return null;
  }

  if (namedSizeRanks.has(normalizedValue)) {
    return namedSizeRanks.get(normalizedValue);
  }

  const dimensions = [...normalizedValue.matchAll(/(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));
  if (dimensions.length >= 2 && /(x|cm|inch|inches|width|height)/i.test(normalizedValue)) {
    return dimensions.reduce((total, dimension) => total * dimension, 1);
  }

  if (dimensions.length > 0) {
    return dimensions[0];
  }

  return null;
}

function optionCombinations(options) {
  return options.reduce(
    (combinations, option) =>
      combinations.flatMap((combination) =>
        option.values.map((value) => ({
          ...combination,
          [option.name]: value
        }))
      ),
    [{}]
  );
}

function slugifyVariantValue(value) {
  return String(value || "option")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "option";
}

function uniqueImportSlug(slug, takenSlugs) {
  const base = String(slug || "sourced-home-accent")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96) || "sourced-home-accent";
  let candidate = base;
  let index = 2;

  while (takenSlugs.has(candidate)) {
    candidate = `${base}-${index}`;
    index += 1;
  }

  takenSlugs.add(candidate);
  return candidate;
}

function reviewKey(review) {
  return review.sourceItemId || review.slug || review.sourceUrl || review.name?.en || JSON.stringify(review);
}

function cleanOptions(options) {
  return (options || [])
    .map((option) => ({
      name: option.name,
      values: (option.values || []).filter((value) => !isInternalOptionValue(value))
    }))
    .filter((option) => option.name && option.values.length > 0)
    .filter((option) => !isGenericSingleOption(option));
}

function isInternalOptionValue(value) {
  return /additional sample image available/i.test(String(value || ""));
}

function isGenericSingleOption(option) {
  if ((option.values || []).length !== 1) {
    return false;
  }

  return /^style$/i.test(option.name || "") || isGenericOptionValue(option.values[0]);
}

function isGenericOptionValue(value) {
  return /^standard$/i.test(String(value || ""));
}

function extensionFromContentType(contentType) {
  if (/avif/i.test(contentType)) return "avif";
  if (/webp/i.test(contentType)) return "webp";
  if (/png/i.test(contentType)) return "png";
  if (/jpe?g/i.test(contentType)) return "jpg";
  return "";
}

function extensionFromUrl(imageUrl) {
  const pathname = new URL(imageUrl).pathname;
  return pathname.match(/\.(avif|webp|png|jpe?g)(?:$|[_.])/i)?.[1]?.replace("jpeg", "jpg") || "";
}

function reviewScore(review) {
  let score = 0;
  if (review.price?.amount !== null && review.price?.amount !== undefined) score += 10;
  if ((review.needsReview || []).length === 0) score += 5;
  if ((review.specifications || []).length > 0) score += 2;
  if ((review.options || []).length > 0) score += 2;
  if (review.image || review.gallery?.length > 0) score += 1;
  return score;
}

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
