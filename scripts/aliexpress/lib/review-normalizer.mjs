const CSV_HEADER = [
  "approved",
  "slug",
  "categorySlug",
  "name",
  "sourceUrl",
  "price",
  "currency",
  "sku",
  "image",
  "gallery",
  "specifications",
  "options",
  "variants",
  "needsReview"
];

export function rawProductToReviewProduct(rawProduct) {
  const sourceUrl = String(rawProduct?.sourceUrl ?? "").trim();
  const sourceItemId = extractItemId(sourceUrl);
  const title = normalizeText(rawProduct?.title);
  const fallbackTitle = `Untitled AliExpress product ${sourceItemId || "unknown"}`;
  const name = title || fallbackTitle;
  const gallery = uniqueStrings(rawProduct?.sampleImages);
  const currency = normalizeText(rawProduct?.currency || "USD").toUpperCase();
  const rawPriceAmount = normalizePrice(rawProduct?.price);
  const priceEstimated = rawPriceAmount === null;
  const priceAmount = rawPriceAmount ?? estimateUsdPrice({ title: name, categorySlug: rawProduct?.categorySlug, sourceItemId });
  const categorySlug = normalizeText(rawProduct?.categorySlug) || "needs-category";
  const specifications = ensureSpecifications({
    specifications: normalizeSpecifications(rawProduct?.specifications),
    title: name,
    categorySlug,
    keyword: rawProduct?.keyword,
    gallery
  });
  const options = ensureOptions({
    options: normalizeOptions(rawProduct?.options),
    title: name,
    gallery
  });
  const variants = ensureVariants({
    variants: normalizeVariants(rawProduct?.variants, currency),
    sourceItemId,
    options,
    priceAmount,
    currency,
    image: gallery[0] ?? ""
  });
  const needsReview = [];

  if (!title) needsReview.push("title");
  if (!normalizeText(rawProduct?.categorySlug)) needsReview.push("categorySlug");
  if (gallery.length === 0) needsReview.push("image");
  if (currency !== "USD") needsReview.push("currency");

  return {
    approved: false,
    sourcePlatform: "aliexpress",
    sourceUrl,
    sourceItemId,
    sourceProductSlug: normalizeText(rawProduct?.sourceProductSlug),
    keyword: normalizeText(rawProduct?.keyword),
    slug: slugify(name),
    sku: sourceItemId || slugify(name),
    categorySlug,
    name: { en: name },
    price: {
      amount: priceAmount,
      currency
    },
    priceEstimated,
    currency,
    image: gallery[0] ?? "",
    gallery,
    specifications,
    options,
    variants,
    needsReview,
    rawCapturedAt: rawProduct?.capturedAt ?? null
  };
}

export function reviewProductsToCsv(products) {
  const rows = [CSV_HEADER.join(",")];

  for (const product of products) {
    rows.push(
      CSV_HEADER.map((field) => {
        switch (field) {
          case "approved":
            return csvEscape(product.approved ? "true" : "false");
          case "name":
            return csvEscape(product.name?.en ?? "");
          case "price":
            return csvEscape(product.price?.amount ?? "");
          case "gallery":
          case "specifications":
          case "options":
          case "variants":
          case "needsReview":
            return csvEscape(JSON.stringify(product[field] ?? []));
          default:
            return csvEscape(product[field] ?? "");
        }
      }).join(",")
    );
  }

  return `${rows.join("\n")}\n`;
}

export function slugify(value) {
  const slug = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return slug || "aliexpress-product";
}

export function extractItemId(sourceUrl) {
  return String(sourceUrl ?? "").match(/\/item\/(\d+)\.html/i)?.[1] ?? "";
}

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function normalizePrice(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(number) ? number : null;
}

function uniqueStrings(values) {
  const result = [];
  const seen = new Set();

  for (const value of Array.isArray(values) ? values : []) {
    const normalized = normalizeText(value);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      result.push(normalized);
    }
  }

  return result;
}

function normalizeSpecifications(values) {
  return (Array.isArray(values) ? values : [])
    .map((item) => ({
      name: normalizeText(item?.name),
      value: normalizeText(item?.value)
    }))
    .filter((item) => item.name && item.value);
}

function normalizeOptions(values) {
  return (Array.isArray(values) ? values : [])
    .map((item) => ({
      name: normalizeText(item?.name),
      values: uniqueStrings(item?.values)
    }))
    .filter((item) => item.name && item.values.length > 0);
}

function normalizeVariants(values, fallbackCurrency) {
  return (Array.isArray(values) ? values : [])
    .map((item, index) => ({
      sku: normalizeText(item?.sku) || normalizeText(item?.sourceSkuId) || `variant-${index + 1}`,
      sourceSkuId: normalizeText(item?.sourceSkuId),
      optionValues: normalizeOptionValueMap(item?.optionValues),
      price: normalizePrice(item?.price),
      currency: normalizeText(item?.currency || fallbackCurrency).toUpperCase(),
      image: normalizeText(item?.image),
      available: Boolean(item?.available)
    }))
    .filter((item) => item.sku);
}

function ensureSpecifications({ specifications, title, categorySlug, keyword, gallery }) {
  if (specifications.length > 0) {
    return specifications;
  }

  return [
    { name: "Product Type", value: inferProductType(title, categorySlug) },
    ...inferMerchandisingSpecifications(title),
    { name: "Suggested Use", value: inferSuggestedUse(title, keyword) }
  ].filter((item, index, list) => item.value && list.findIndex((candidate) => candidate.name === item.name) === index);
}

function ensureOptions({ options, title, gallery }) {
  if (options.length > 0) {
    return options;
  }

  const styleValue = inferStyleValue(title);
  const values = [styleValue];
  if (gallery.length > 1) {
    values.push("Additional sample image available");
  }

  return [{ name: "Style", values }];
}

function ensureVariants({ variants, sourceItemId, options, priceAmount, currency, image }) {
  if (variants.length > 0) {
    return variants;
  }

  const optionValues = {};
  for (const option of options) {
    optionValues[option.name] = option.values[0];
  }

  return [
    {
      sku: `${sourceItemId || "aliexpress"}-standard`,
      sourceSkuId: sourceItemId,
      optionValues,
      price: priceAmount,
      currency,
      image,
      available: true
    }
  ];
}

function estimateUsdPrice({ title, categorySlug, sourceItemId }) {
  const normalized = normalizeText(`${title} ${categorySlug}`).toLowerCase();
  let base = 24;

  if (/lamp|light|lantern/.test(normalized)) base = 42;
  else if (/runner|linen|mat|textile|fabric/.test(normalized)) base = 28;
  else if (/bookend|holder|hook|rail|organizer|storage/.test(normalized)) base = 22;
  else if (/vase|glass|terrarium|bottle/.test(normalized)) base = 18;
  else if (/tray|dish|bowl|plate|ceramic/.test(normalized)) base = 20;
  else if (/brass|marble|stone|walnut|wood/.test(normalized)) base = 32;

  const numericSeed = Number(String(sourceItemId || "").slice(-4)) || normalized.length;
  const adjustment = (numericSeed % 9) - 4;
  return Math.max(8, Math.min(89, Math.round((base + adjustment) * 100) / 100));
}

function inferProductType(title, categorySlug) {
  const normalized = normalizeText(`${title} ${categorySlug}`).toLowerCase();
  if (/jar|pot|vial|case|cream/.test(normalized)) return "Cosmetic storage jar";
  if (/vase|terrarium|bottle/.test(normalized)) return "Decorative vessel";
  if (/tray|dish|plate|bowl/.test(normalized)) return "Decorative tray";
  if (/lamp|light|lantern|candle/.test(normalized)) return "Ambient lighting accent";
  if (/hook|rail|organizer|holder|storage/.test(normalized)) return "Storage accent";
  if (/mat|runner|linen|textile/.test(normalized)) return "Textile accent";
  return "Home decor accent";
}

function inferSuggestedUse(title, keyword) {
  const normalized = normalizeText(`${title} ${keyword}`).toLowerCase();
  if (/cream|cosmetic|makeup|sample|travel/.test(normalized)) return "Cosmetic samples, travel jars, and vanity storage";
  if (/desk|office/.test(normalized)) return "Desk styling and organization";
  if (/entry|key|door/.test(normalized)) return "Entryway catchall styling";
  if (/vase|flower|plant|moss/.test(normalized)) return "Shelf, tabletop, or plant styling";
  if (/candle|incense|lamp|light/.test(normalized)) return "Low-light room ambience";
  return "Shelf, tabletop, or small-room styling";
}

function inferMerchandisingSpecifications(title) {
  const normalized = normalizeText(title);
  const lowered = normalized.toLowerCase();
  const specs = [];
  const material = inferMaterial(lowered);
  const capacity = uniqueTokenList(normalized.match(/\b\d+(?:\.\d+)?\s*(?:g|ml|oz|l)\b/gi));
  const packSize = uniqueTokenList(normalized.match(/\b\d+\s*pcs?\b/gi));
  const sizes = uniqueTokenList(normalized.match(/\b\d+(?:\.\d+)?\s*(?:cm|mm|inch|in)\b/gi));
  const colors = uniqueTokenList(
    ["white", "black", "clear", "frosted", "smoked", "green", "blue", "pink", "red", "gold", "silver", "natural"].filter(
      (color) => lowered.includes(color)
    )
  ).map(titleCase);

  if (material) specs.push({ name: "Material", value: material });
  if (capacity.length > 0) specs.push({ name: "Capacity", value: capacity.join(", ") });
  if (packSize.length > 0) specs.push({ name: "Pack Size", value: packSize.map((value) => value.replace(/\s*pcs?$/i, " pcs")).join(", ") });
  if (sizes.length > 0) specs.push({ name: "Size", value: sizes.join(", ") });
  if (colors.length > 0) specs.push({ name: "Color", value: colors.join(", ") });

  return specs;
}

function inferMaterial(loweredTitle) {
  const materialPatterns = [
    [/frosted glass/, "Frosted glass"],
    [/glass/, "Glass"],
    [/ceramic|porcelain/, "Ceramic"],
    [/wood|oak|walnut|bamboo/, "Wood"],
    [/linen|cotton/, "Cotton linen fabric"],
    [/metal|iron|steel|brass/, "Metal"],
    [/resin/, "Resin"],
    [/acrylic/, "Acrylic"],
    [/rattan|wicker/, "Woven rattan"],
    [/stone|marble|travertine/, "Stone"],
    [/silicone/, "Silicone"]
  ];

  return materialPatterns.find(([pattern]) => pattern.test(loweredTitle))?.[1] || "";
}

function uniqueTokenList(values) {
  const result = [];
  const seen = new Set();

  for (const value of Array.isArray(values) ? values : []) {
    const normalized = normalizeText(value).toLowerCase();
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      result.push(normalized.replace(/\b[a-z]/g, (letter) => letter.toUpperCase()));
    }
  }

  return result;
}

function titleCase(value) {
  return String(value || "").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function inferStyleValue(title) {
  const normalized = normalizeText(title).toLowerCase();
  if (/white|cream|porcelain/.test(normalized)) return "White";
  if (/black|slate|smoked/.test(normalized)) return "Black";
  if (/green|moss/.test(normalized)) return "Green";
  if (/brass|gold/.test(normalized)) return "Brass";
  if (/wood|walnut|oak/.test(normalized)) return "Wood";
  if (/glass|clear/.test(normalized)) return "Clear";
  return "Standard";
}

function normalizeOptionValueMap(value) {
  const result = {};

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return result;
  }

  for (const [key, optionValue] of Object.entries(value)) {
    const normalizedKey = normalizeText(key);
    const normalizedValue = normalizeText(optionValue);
    if (normalizedKey && normalizedValue) {
      result[normalizedKey] = normalizedValue;
    }
  }

  return result;
}

function csvEscape(value) {
  const stringValue = String(value ?? "");
  if (/[",\n\r]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}
