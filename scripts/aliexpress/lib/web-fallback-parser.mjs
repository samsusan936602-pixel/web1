const OPTION_NAMES = ["Color", "Size", "Ships From", "Style", "Lampshade Color", "Emitting Color"];
const SPEC_NAMES = ["Material", "Size", "Color", "Style", "Shape", "Origin", "Use", "Feature", "Brand Name"];

export function parseVisibleAliExpressPage({ documentTitle = "", h1 = "", ogTitle = "", bodyText = "" }) {
  const title = cleanTitle(chooseTitle({ documentTitle, h1, ogTitle }));
  const normalizedBody = normalizeText(bodyText);
  const priceMatch = normalizedBody.match(/\b(USD|US\s*\$|HKD|EUR|GBP|CAD|AUD)\s*([0-9]+(?:\.[0-9]{1,2})?)/i);
  const currency = normalizeCurrency(priceMatch?.[1] || "USD");
  const price = priceMatch ? Number(priceMatch[2]) : null;

  return {
    title,
    price: Number.isFinite(price) ? price : null,
    currency,
    specifications: parseNamedPairs(normalizedBody, SPEC_NAMES),
    options: parseOptions(normalizedBody)
  };
}

function chooseTitle({ documentTitle, h1, ogTitle }) {
  for (const value of [h1, ogTitle, documentTitle]) {
    const normalized = normalizeText(value);
    if (normalized && !/^aliexpress$/i.test(normalized)) {
      return normalized;
    }
  }

  return "";
}

function cleanTitle(value) {
  return normalizeText(value)
    .replace(/\s+-\s+AliExpress(?:\s+\d+)?$/i, "")
    .replace(/\s+\|\s+AliExpress.*$/i, "");
}

function parseOptions(bodyText) {
  return OPTION_NAMES.map((name) => {
    const value = parseFieldValue(bodyText, name);
    return value ? { name, values: [value] } : null;
  }).filter(Boolean);
}

function parseNamedPairs(bodyText, names) {
  const pairs = [];
  const seen = new Set();

  for (const name of names) {
    const value = parseFieldValue(bodyText, name);
    const key = `${name}:${value}`;
    if (value && !seen.has(key)) {
      seen.add(key);
      pairs.push({ name, value });
    }
  }

  return pairs;
}

function parseFieldValue(bodyText, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stopWords = [
    "Customer Reviews",
    "Specifications",
    "Description",
    "Store",
    "Shipping",
    "Quantity",
    "Add to cart",
    "Buy now",
    ...OPTION_NAMES.filter((optionName) => optionName !== name),
    ...SPEC_NAMES.filter((specName) => specName !== name)
  ]
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const match = bodyText.match(new RegExp(`\\b${escaped}\\s*:\\s*(.+?)(?=\\s+(?:${stopWords})\\b|$)`, "i"));

  return normalizeText(match?.[1] || "")
    .replace(/\s{2,}/g, " ")
    .slice(0, 120);
}

function normalizeCurrency(value) {
  const normalized = normalizeText(value).toUpperCase();
  if (normalized.startsWith("US")) return "USD";
  return normalized || "USD";
}

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
