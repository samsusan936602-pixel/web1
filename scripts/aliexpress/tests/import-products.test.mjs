import assert from "node:assert/strict";
import test from "node:test";

import { mergeReviewProductsIntoCatalog } from "../lib/import-products.mjs";

test("imports reviewed products into existing site product slots without source URLs", () => {
  const products = mergeReviewProductsIntoCatalog({
    baseProducts: [
      {
        id: "prod-ceramic-landing-tray",
        slug: "ceramic-landing-tray",
        categorySlug: "entryway-objects",
        name: { en: "Ceramic Landing Tray" },
        summary: { en: "Old summary" },
        description: { en: "Old description" },
        details: [{ en: "Old detail" }],
        material: { en: "Old material" },
        dimensions: { en: "Old dimensions" },
        care: { en: "Old care" },
        bestFor: { en: "Old best for" },
        giftNote: { en: "Old gift note" },
        family: { en: "ceramic trays" },
        price: { amount: 62, currency: "USD" },
        image: "/images/product-ceramic-landing-tray.png",
        palette: "#F0E8D8",
        isFeatured: true
      }
    ],
    reviewProducts: [
      {
        approved: true,
        sourceUrl: "https://www.aliexpress.com/item/1005008542678805.html",
        sourceProductSlug: "ceramic-landing-tray",
        name: { en: "Alloy Ceramic Fruit Tray" },
        summary: { en: "Imported summary" },
        categorySlug: "entryway-objects",
        price: { amount: 565.62, currency: "HKD" },
        image: "https://ae01.alicdn.com/kf/Sabc.jpg",
        localImage: "/images/imported/aliexpress/ceramic-landing-tray/main.jpg",
        localGalleryImages: [
          "/images/imported/aliexpress/ceramic-landing-tray/detail-1.jpg",
          "/images/imported/aliexpress/ceramic-landing-tray/detail-2.jpg"
        ],
        specifications: [{ name: "Material", value: "Ceramic" }],
        options: [{ name: "Color", values: ["White"] }],
        needsReview: []
      }
    ],
    exchangeRates: {
      HKD: { USD: 0.1282 }
    }
  });

  assert.equal(products[0].slug, "ceramic-landing-tray");
  assert.equal(products[0].id, "prod-ceramic-landing-tray");
  assert.equal(products[0].name.en, "Ceramic Tray");
  assert.deepEqual(products[0].price, { amount: 72.51, currency: "USD" });
  assert.equal(products[0].image, "/images/imported/aliexpress/ceramic-landing-tray/main.jpg");
  assert.deepEqual(products[0].galleryImages, [
    "/images/imported/aliexpress/ceramic-landing-tray/detail-1.jpg",
    "/images/imported/aliexpress/ceramic-landing-tray/detail-2.jpg"
  ]);
  assert.equal("sourceUrl" in products[0], false);
  assert.equal(products[0].details[0].en, "Ceramic construction matched to tray.");
  assert.equal(products[0].care.en, "Hand wash or wipe clean with a soft cloth; avoid hard impacts.");
  assert.notEqual(products[0].bestFor.en, "Old best for");
  assert.deepEqual(products[0].specifications, [{ name: "Material", value: "Ceramic" }]);
  assert.deepEqual(products[0].options, [{ name: "Color", values: ["White"] }]);
});

test("keeps merchandising-only copy out of product descriptions and preserves selectable fields", () => {
  const products = mergeReviewProductsIntoCatalog({
    baseProducts: [
      {
        id: "prod-glass-vase",
        slug: "glass-vase",
        categorySlug: "tabletop-vessels",
        name: { en: "Glass Vase" },
        summary: { en: "Old summary" },
        description: { en: "" },
        details: [],
        material: { en: "Old material" },
        dimensions: { en: "Old dimensions" },
        care: { en: "Old care" },
        bestFor: { en: "Old best for" },
        giftNote: { en: "Old gift note" },
        family: { en: "vases" },
        price: { amount: 30, currency: "USD" },
        image: "/images/product-glass-vase.png",
        palette: "#D8E7DF"
      }
    ],
    reviewProducts: [
      {
        sourceProductSlug: "glass-vase",
        sku: "100500123",
        name: { en: "Clear Ribbed Glass Vase" },
        price: { amount: 28, currency: "USD" },
        localImage: "/images/imported/aliexpress/glass-vase/main.jpg",
        specifications: [
          { name: "Material", value: "Glass" },
          { name: "Height", value: "8 in" }
        ],
        options: [{ name: "Color", values: ["Clear", "Amber"] }],
        variants: [
          {
            sku: "100500123-clear",
            optionValues: { Color: "Clear" },
            price: 28,
            currency: "USD",
            image: "/images/imported/aliexpress/glass-vase/main.jpg",
            available: true
          }
        ]
      }
    ],
    exchangeRates: {}
  });

  const product = products[0];
  const allCopy = [product.description.en, ...product.details.map((detail) => detail.en)].join(" ");

  assert.match(product.description.en, /Clear Ribbed Glass Vase/);
  assert.doesNotMatch(allCopy, /Additional sample image available/i);
  assert.doesNotMatch(allCopy, /SKU and variant data prepared/i);
  assert.doesNotMatch(allCopy, /merchandising review/i);
  assert.doesNotMatch(allCopy, /Variant SKU:/i);
  assert.deepEqual(product.specifications, [
    { name: "Material", value: "Glass" },
    { name: "Height", value: "8 in" }
  ]);
  assert.deepEqual(product.options, [{ name: "Color", values: ["Clear", "Amber"] }]);
  assert.deepEqual(product.variants, [
    {
      sku: "100500123-clear",
      optionValues: { Color: "Clear" },
      price: 28,
      currency: "USD",
      image: "/images/imported/aliexpress/glass-vase/main.jpg",
      available: true
    }
  ]);
});

test("generates product-specific card summaries instead of generic accent copy", () => {
  const products = mergeReviewProductsIntoCatalog({
    baseProducts: [
      {
        id: "prod-glass-vase",
        slug: "glass-vase",
        categorySlug: "tabletop-vessels",
        name: { en: "Glass Vase" },
        summary: { en: "" },
        description: { en: "" },
        details: [],
        material: { en: "" },
        dimensions: { en: "" },
        care: { en: "" },
        bestFor: { en: "" },
        giftNote: { en: "" },
        family: { en: "vases" },
        price: { amount: 30, currency: "USD" },
        image: "/images/product-glass-vase.png",
        palette: "#D8E7DF"
      }
    ],
    reviewProducts: [
      {
        sourceProductSlug: "glass-vase",
        name: { en: "Clear Ribbed Glass Vase" },
        price: { amount: 28, currency: "USD" },
        specifications: [
          { name: "Product Type", value: "Decorative vessel" },
          { name: "Material", value: "Glass" },
          { name: "Suggested Use", value: "single stems and shelf styling" }
        ],
        options: [{ name: "Color", values: ["Clear"] }]
      }
    ],
    exchangeRates: {}
  });

  assert.match(products[0].summary.en, /vase|vessel|glass|stem/i);
  assert.doesNotMatch(products[0].summary.en, /A home accent selected for small-space styling/i);
  assert.doesNotMatch(products[0].summary.en, /A sourced home accent selected/i);
});

test("shortens supplier SEO titles into compact storefront product names", () => {
  const products = mergeReviewProductsIntoCatalog({
    baseProducts: [
      {
        id: "prod-ceramic-tray",
        slug: "ceramic-tray",
        categorySlug: "entryway-objects",
        name: { en: "Ceramic Tray" },
        summary: { en: "" },
        description: { en: "" },
        details: [],
        material: { en: "" },
        dimensions: { en: "" },
        care: { en: "" },
        bestFor: { en: "" },
        giftNote: { en: "" },
        family: { en: "trays" },
        price: { amount: 30, currency: "USD" },
        image: "/images/product-ceramic-tray.png",
        palette: "#F0E8D8"
      }
    ],
    reviewProducts: [
      {
        sourceProductSlug: "ceramic-tray",
        name: {
          en: "Ceramic Tray Decorative White Oval Breakfast Western Food Dessert Plate Multi-function Jewelry Storage Home Kitchen Supplies"
        },
        price: { amount: 19, currency: "USD" },
        specifications: [
          { name: "Material", value: "Ceramic" },
          { name: "Product Type", value: "Decorative tray" }
        ],
        options: [{ name: "Style", values: ["White"] }]
      }
    ],
    exchangeRates: {}
  });

  assert.ok(products[0].name.en.length <= 48);
  assert.match(products[0].name.en, /Ceramic/i);
  assert.match(products[0].name.en, /Tray/i);
  assert.doesNotMatch(products[0].name.en, /Breakfast|Western Food|Multi-function|Kitchen Supplies/i);
});
