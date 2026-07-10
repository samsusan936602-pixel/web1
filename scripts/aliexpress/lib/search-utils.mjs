const PRODUCT_URL_PATTERN = /(?:https?:)?\/\/(?:www\.)?aliexpress\.(?:com|us)\/item\/(\d+)\.html|(?:href=["'])(?:\/item\/)(\d+)\.html/gi;

export function buildAliExpressSearchUrl({ keyword, page = 1, shipTo = "US" }) {
  const normalizedKeyword = String(keyword ?? "").trim();

  if (!normalizedKeyword) {
    throw new Error("keyword is required");
  }

  const url = new URL("https://www.aliexpress.com/wholesale");
  url.searchParams.set("SearchText", normalizedKeyword);
  url.searchParams.set("page", String(Math.max(1, Number(page) || 1)));
  url.searchParams.set("shipTo", String(shipTo || "US").toUpperCase());
  return url;
}

export function normalizeAliExpressProductUrl(value) {
  const rawValue = String(value ?? "").trim();

  if (!rawValue) {
    return "";
  }

  const withProtocol = rawValue.startsWith("//")
    ? `https:${rawValue}`
    : rawValue.startsWith("/")
      ? `https://www.aliexpress.com${rawValue}`
      : rawValue;

  const match = withProtocol.match(/\/item\/(\d+)\.html/i);
  if (!match) {
    return "";
  }

  return `https://www.aliexpress.com/item/${match[1]}.html`;
}

export function extractProductLinks(markup) {
  const links = [];
  const seen = new Set();
  const source = String(markup ?? "");

  for (const match of source.matchAll(PRODUCT_URL_PATTERN)) {
    const itemId = match[1] || match[2];
    const normalized = normalizeAliExpressProductUrl(`/item/${itemId}.html`);

    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      links.push(normalized);
    }
  }

  return links;
}
