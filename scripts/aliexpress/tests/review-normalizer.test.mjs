import assert from "node:assert/strict";
import test from "node:test";

import { rawProductToReviewProduct, reviewProductsToCsv } from "../lib/review-normalizer.mjs";

test("normalizes raw AliExpress product data into a review-ready product", () => {
  const product = rawProductToReviewProduct({
    sourceUrl: "https://www.aliexpress.com/item/3256809000000001.html",
    title: "Ceramic Moon Tray for Keys",
    categorySlug: "entryway-objects",
    keyword: "home decor tray",
    currency: "USD",
    price: 12.34,
    sampleImages: [
      "https://ae01.alicdn.com/kf/Sabc.jpg_960x960.jpg",
      "https://ae01.alicdn.com/kf/Sabc.jpg_960x960.jpg",
      "https://ae01.alicdn.com/kf/Sdef.jpg_960x960.jpg"
    ],
    specifications: [
      { name: "Material", value: "Ceramic" },
      { name: "Size", value: "15 x 12 cm" }
    ],
    options: [
      { name: "Color", values: ["White", "Green"] },
      { name: "Ships From", values: ["China"] }
    ],
    variants: [
      {
        sku: "3256809000000001-white",
        sourceSkuId: "1200000001",
        optionValues: { Color: "White", "Ships From": "China" },
        price: 12.34,
        currency: "USD",
        image: "https://ae01.alicdn.com/kf/Swhite.jpg_960x960.jpg",
        available: true
      }
    ]
  });

  assert.equal(product.approved, false);
  assert.equal(product.slug, "ceramic-moon-tray-for-keys");
  assert.equal(product.name.en, "Ceramic Moon Tray for Keys");
  assert.equal(product.categorySlug, "entryway-objects");
  assert.equal(product.sourceUrl, "https://www.aliexpress.com/item/3256809000000001.html");
  assert.equal(product.image, "https://ae01.alicdn.com/kf/Sabc.jpg_960x960.jpg");
  assert.deepEqual(product.gallery, [
    "https://ae01.alicdn.com/kf/Sabc.jpg_960x960.jpg",
    "https://ae01.alicdn.com/kf/Sdef.jpg_960x960.jpg"
  ]);
  assert.equal(product.sku, "3256809000000001");
  assert.equal(product.specifications[0].name, "Material");
  assert.equal(product.options[0].name, "Color");
  assert.equal(product.variants[0].sku, "3256809000000001-white");
  assert.equal(product.needsReview.length, 0);
});

test("estimates price and fills merchandising fields for incomplete raw products", () => {
  const product = rawProductToReviewProduct({
    sourceUrl: "https://www.aliexpress.com/item/3256809000000002.html",
    title: "Glass Bud Vase Home Decor",
    categorySlug: "tabletop-vessels",
    keyword: "home decor vase",
    currency: "USD",
    price: null,
    sampleImages: ["https://ae01.alicdn.com/kf/Svase.jpg"],
    specifications: [],
    options: [],
    variants: []
  });

  assert.equal(product.approved, false);
  assert.equal(product.name.en, "Glass Bud Vase Home Decor");
  assert.equal(product.categorySlug, "tabletop-vessels");
  assert.equal(product.price.currency, "USD");
  assert.equal(typeof product.price.amount, "number");
  assert.equal(product.priceEstimated, true);
  assert.ok(product.price.amount >= 12 && product.price.amount <= 89);
  assert.ok(product.specifications.length >= 3);
  assert.ok(product.options.length >= 1);
  assert.ok(product.variants.length >= 1);
  assert.equal(product.variants[0].sku, "3256809000000002-standard");
  assert.deepEqual(product.needsReview, []);
});

test("exports review products as CSV with JSON-encoded variable fields", () => {
  const product = rawProductToReviewProduct({
    sourceUrl: "https://www.aliexpress.com/item/3256809000000001.html",
    title: "Ceramic Moon Tray",
    categorySlug: "entryway-objects",
    keyword: "home decor tray",
    currency: "USD",
    price: 12.34,
    sampleImages: ["https://ae01.alicdn.com/kf/Sabc.jpg_960x960.jpg"],
    specifications: [{ name: "Material", value: "Ceramic" }],
    options: [{ name: "Color", values: ["White"] }],
    variants: []
  });

  const csv = reviewProductsToCsv([product]);

  assert.equal(
    csv.split("\n")[0],
    "approved,slug,categorySlug,name,sourceUrl,price,currency,sku,image,gallery,specifications,options,variants,needsReview"
  );
  assert.match(csv, /ceramic-moon-tray/);
  assert.match(csv, /""name"":""Material"",""value"":""Ceramic""/);
});
