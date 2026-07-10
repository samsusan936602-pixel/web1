import assert from "node:assert/strict";
import test from "node:test";

import { buildAliExpressSearchUrl, extractProductLinks, normalizeAliExpressProductUrl } from "../lib/search-utils.mjs";

test("builds an AliExpress keyword search URL with page and ship-to parameters", () => {
  const url = buildAliExpressSearchUrl({
    keyword: "home decor tray",
    page: 2,
    shipTo: "US"
  });

  assert.equal(url.origin, "https://www.aliexpress.com");
  assert.equal(url.pathname, "/wholesale");
  assert.equal(url.searchParams.get("SearchText"), "home decor tray");
  assert.equal(url.searchParams.get("page"), "2");
  assert.equal(url.searchParams.get("shipTo"), "US");
});

test("normalizes product URLs to stable item links", () => {
  const url = normalizeAliExpressProductUrl(
    "https://www.aliexpress.com/item/3256809123456789.html?spm=a2g0o.productlist.main.1&gps-id=pcStoreLeaderboard"
  );

  assert.equal(url, "https://www.aliexpress.com/item/3256809123456789.html");
});

test("extracts unique AliExpress product links from search page markup", () => {
  const links = extractProductLinks(`
    <a href="//www.aliexpress.com/item/3256809000000001.html?spm=one">one</a>
    <a href="https://www.aliexpress.us/item/3256809000000002.html?algo_pvid=two">two</a>
    <a href="/item/3256809000000001.html?duplicate=true">duplicate</a>
    <a href="https://example.com/item/3256809000000003.html">not ali</a>
  `);

  assert.deepEqual(links, [
    "https://www.aliexpress.com/item/3256809000000001.html",
    "https://www.aliexpress.com/item/3256809000000002.html"
  ]);
});
