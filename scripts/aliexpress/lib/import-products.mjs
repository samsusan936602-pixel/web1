import { convertMoneyToUsd } from "./currency-utils.mjs";

export function mergeReviewProductsIntoCatalog({ baseProducts, reviewProducts, exchangeRates }) {
  const reviewsBySlug = new Map();
  const sequentialReviews = [];

  for (const review of reviewProducts || []) {
    if (review.sourceProductSlug) {
      reviewsBySlug.set(review.sourceProductSlug, review);
    } else {
      sequentialReviews.push(review);
    }
  }

  let sequentialIndex = 0;

  return (baseProducts || []).map((baseProduct) => {
    const review = reviewsBySlug.get(baseProduct.slug) || sequentialReviews[sequentialIndex++];

    if (!review) {
      return baseProduct;
    }

    return mergeOneProduct({ baseProduct, review, exchangeRates });
  });
}

export function mergeOneProduct({ baseProduct, review, exchangeRates }) {
  const converted = convertMoneyToUsd({
    amount: review.price?.amount,
    currency: review.price?.currency,
    rates: exchangeRates
  });
  const details = detailsFromReview(review);
  const material = materialFromReview(review) || baseProduct.material.en;
  const dimensions = dimensionsFromReview(review) || baseProduct.dimensions.en;

  return {
    ...baseProduct,
    categorySlug: baseProduct.categorySlug,
    name: { en: displayNameFromReview(review, baseProduct.name.en) },
    summary: {
      en: review.summary?.en || summaryFromReview(review, baseProduct.name.en)
    },
    description: {
      en: review.description?.en || descriptionFromReview(review)
    },
    details,
    material: { en: material },
    dimensions: { en: dimensions },
    care: { en: careFromReview(review) },
    bestFor: { en: bestForFromReview(review) },
    giftNote: { en: giftNoteFromReview(review) },
    family: { en: familyFromReview(review) || baseProduct.family.en },
    price: {
      amount: converted.amount,
      currency: "USD"
    },
    image: review.localImage || baseProduct.image,
    galleryImages: review.localGalleryImages?.length ? review.localGalleryImages : baseProduct.galleryImages,
    sku: review.sku,
    specifications: review.specifications || [],
    options: review.options || [],
    variants: variantsForImport(review)
  };
}

export function productToTypeScript(product) {
  return JSON.stringify(product, null, 2)
    .replace(/"([^"]+)":/g, "$1:")
    .replace(/"USD"/g, '"USD"');
}

function detailsFromReview(review) {
  return detailSentencesFromReview(review).map((detail) => ({ en: detail })).slice(0, 4);
}

function findSpecification(review, name) {
  return (review.specifications || []).find((item) => item.name?.toLowerCase() === name.toLowerCase())?.value;
}

function findOption(review, name) {
  return (review.options || []).find((item) => item.name?.toLowerCase() === name.toLowerCase())?.values?.[0];
}

function materialFromReview(review) {
  return findSpecification(review, "Material") || keywordFromTitle(review.name?.en, MATERIAL_KEYWORDS);
}

function dimensionsFromReview(review) {
  return (
    findSpecification(review, "Size") ||
    findSpecification(review, "Dimensions") ||
    findSpecification(review, "Capacity") ||
    findSpecification(review, "Pack Size") ||
    findOption(review, "Size") ||
    findOption(review, "Capacity") ||
    ""
  );
}

function careFromReview(review) {
  const material = materialFromReview(review).toLowerCase();
  if (/glass|ceramic|porcelain/.test(material)) return "Hand wash or wipe clean with a soft cloth; avoid hard impacts.";
  if (/linen|cotton|fabric/.test(material)) return "Spot clean gently and air dry fully before storing.";
  if (/wood|bamboo|rattan|wicker/.test(material)) return "Dust dry and keep away from prolonged moisture.";
  if (/metal|brass|iron|steel/.test(material)) return "Wipe dry after cleaning to help preserve the finish.";
  return "Wipe gently with a soft dry cloth.";
}

function bestForFromReview(review) {
  return findSpecification(review, "Suggested Use") || inferBestForFromTitle(review.name?.en);
}

function giftNoteFromReview(review) {
  const subject = subjectFromTitle(review.name?.en) || "home accent";
  return `A practical ${subject} for everyday styling, organizing, or small gifting.`;
}

function familyFromReview(review) {
  return findSpecification(review, "Product Type") || subjectFromProductType(findSpecification(review, "Suggested Use"));
}

function detailSentencesFromReview(review) {
  const title = review.name?.en || "Product";
  const material = materialFromReview(review);
  const dimensions = dimensionsFromReview(review);
  const color = findSpecification(review, "Color") || findOption(review, "Color") || findOption(review, "Pattern");
  const use = bestForFromReview(review);
  const details = [];

  if (material) details.push(`${material} construction matched to ${subjectFromTitle(title) || "the product"}.`);
  if (dimensions) details.push(`Available specification: ${dimensions}.`);
  if (color) details.push(`Selectable finish or style: ${color}.`);
  if (use) details.push(`Suited for ${use.toLowerCase()}.`);

  return details.length > 0 ? details : [`${displayNameFromReview(review, title)} selected for everyday home use.`];
}

function inferBestForFromTitle(title) {
  const normalized = String(title || "").toLowerCase();
  if (/cream|cosmetic|makeup|sample|travel/.test(normalized)) return "Cosmetic samples, travel jars, and vanity storage";
  if (/vase|flower|plant|moss/.test(normalized)) return "Shelf, tabletop, or plant styling";
  if (/hook|key|entry|door/.test(normalized)) return "Entryway organization and wall storage";
  if (/tray|dish|bowl|plate/.test(normalized)) return "Jewelry, keys, tabletop catchalls, and decorative display";
  if (/bag|box|organizer|storage/.test(normalized)) return "Small accessory storage and drawer organization";
  return "Shelf, tabletop, or small-room styling";
}

function summaryFromReview(review, fallbackTitle) {
  const title = displayNameFromReview(review, fallbackTitle);
  const productType = findSpecification(review, "Product Type");
  const material = findSpecification(review, "Material");
  const suggestedUse = findSpecification(review, "Suggested Use");
  const titleSubject = subjectFromTitle(title) || "home accent";

  if (material && suggestedUse) {
    return `${material} ${titleSubject} for ${suggestedUse.toLowerCase()}.`;
  }

  if (productType && suggestedUse) {
    return `${capitalize(productType)} for ${suggestedUse.toLowerCase()}.`;
  }

  if (material) {
    return `${material} ${titleSubject} with a compact decorative profile.`;
  }

  if (suggestedUse) {
    return `${capitalize(titleSubject)} for ${suggestedUse.toLowerCase()}.`;
  }

  return `${capitalize(titleSubject)} for tabletop styling, storage, or shelf display.`;
}

function descriptionFromReview(review) {
  const title = displayNameFromReview(review, "This home accent");
  const productType = findSpecification(review, "Product Type");
  const suggestedUse = findSpecification(review, "Suggested Use");

  if (productType && suggestedUse) {
    return `${title} is a ${productType.toLowerCase()} suited for ${suggestedUse.toLowerCase()}.`;
  }

  if (suggestedUse) {
    return `${title} is designed for ${suggestedUse.toLowerCase()}.`;
  }

  return `${title} is a compact home accent for tabletop styling, shelf moments, and everyday decorative use.`;
}

function variantsForImport(review) {
  return (review.variants || []).map((variant) => ({
    sku: variant.sku,
    optionValues: variant.optionValues || {},
    price: variant.price,
    currency: "USD",
    image: review.localImage || variant.image || "",
    available: variant.available !== false
  }));
}

export function displayNameFromReview(review, fallbackTitle) {
  const title = review.name?.en || fallbackTitle || "Home Accent";
  const material = compactMaterial(findSpecification(review, "Material")) || keywordFromTitle(title, MATERIAL_KEYWORDS);
  const subject = subjectFromTitle(title) || subjectFromProductType(findSpecification(review, "Product Type")) || subjectFromTitle(fallbackTitle);
  const descriptors = descriptorWords(title);
  const words = [];

  for (const descriptor of descriptors) {
    if (!words.some((word) => sameWord(word, descriptor))) {
      words.push(descriptor);
    }
  }
  if (material && !words.some((word) => sameWord(word, material))) {
    words.push(material);
  }
  if (subject && !words.some((word) => sameWord(word, subject))) {
    words.push(subject);
  }

  const compact = titleCase(words.slice(0, 5).join(" "));
  if (compact && compact.length <= 48) {
    return compact;
  }

  if (compact) {
    return trimToWords(compact, 48);
  }

  return trimToWords(cleanTitleFallback(title), 48);
}

function subjectFromProductType(productType) {
  const normalized = String(productType || "").toLowerCase();
  if (normalized.includes("tray")) return "tray";
  if (normalized.includes("vessel")) return "vase";
  if (normalized.includes("storage")) return "organizer";
  if (normalized.includes("lighting")) return "lamp";
  if (normalized.includes("decor")) return "decor accent";
  return "";
}

function subjectFromTitle(title) {
  const normalized = String(title || "").toLowerCase();
  const subjects = [
    ["bookends", "bookends"],
    ["tray", "tray"],
    ["vase", "vase"],
    ["hook", "hook"],
    ["bookend", "bookend"],
    ["lamp", "lamp"],
    ["bag", "storage bag"],
    ["box", "storage box"],
    ["bowl", "bowl"],
    ["holder", "holder"],
    ["rack", "rack"],
    ["basket", "basket"],
    ["pillow", "pillow cover"],
    ["runner", "table runner"],
    ["cloth", "textile accent"],
    ["case", "storage case"],
    ["organizer", "organizer"],
    ["dish", "dish"],
    ["plate", "plate"]
  ];

  return subjects.find(([keyword]) => normalized.includes(keyword))?.[1] || "";
}

function capitalize(value) {
  return String(value || "").replace(/^\w/, (letter) => letter.toUpperCase());
}

const MATERIAL_KEYWORDS = [
  "ceramic",
  "glass",
  "wood",
  "walnut",
  "bamboo",
  "brass",
  "metal",
  "linen",
  "cotton",
  "resin",
  "stone",
  "marble",
  "travertine",
  "coconut",
  "shell",
  "porcelain"
];

const DESCRIPTOR_KEYWORDS = [
  "white",
  "black",
  "clear",
  "smoked",
  "natural",
  "rustic",
  "vintage",
  "nordic",
  "minimalist",
  "ribbed",
  "striped",
  "floral",
  "oval",
  "round",
  "rectangular",
  "irregular",
  "wall mounted",
  "cat",
  "starfish",
  "shell",
  "wabi sabi"
];

const FILLER_WORDS = new Set([
  "home",
  "decor",
  "decorative",
  "supplies",
  "kitchen",
  "western",
  "food",
  "dessert",
  "multi",
  "function",
  "multifunction",
  "multi-function",
  "for",
  "and",
  "with",
  "new",
  "high",
  "quality",
  "storage"
]);

function compactMaterial(value) {
  const material = String(value || "").split(/[,&/]/)[0]?.trim();
  return material && material.length <= 18 ? material.toLowerCase() : "";
}

function keywordFromTitle(title, keywords) {
  const normalized = String(title || "").toLowerCase();
  return keywords.find((keyword) => normalized.includes(keyword)) || "";
}

function descriptorWords(title) {
  const normalized = String(title || "").toLowerCase().replace(/[-_/]+/g, " ");
  return DESCRIPTOR_KEYWORDS.filter((keyword) => normalized.includes(keyword)).slice(0, 2);
}

function titleCase(value) {
  return String(value || "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

function trimToWords(value, maxLength) {
  const words = String(value || "").split(/\s+/).filter(Boolean);
  const kept = [];

  for (const word of words) {
    const next = [...kept, word].join(" ");
    if (next.length > maxLength) break;
    kept.push(word);
  }

  return kept.join(" ") || String(value || "").slice(0, maxLength).trim();
}

function cleanTitleFallback(title) {
  return titleCase(
    String(title || "")
      .replace(/[-_/]+/g, " ")
      .split(/\s+/)
      .filter((word) => word && !FILLER_WORDS.has(word.toLowerCase()))
      .slice(0, 5)
      .join(" ")
  );
}

function sameWord(left, right) {
  const normalize = (value) => String(value || "").toLowerCase().replace(/s$/, "");
  return normalize(left) === normalize(right);
}
