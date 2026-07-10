import assert from "node:assert/strict";
import test from "node:test";

import {
  affiliateProductToRawProduct,
  buildTopApiRequest,
  hasAliExpressApiCredentials,
  mapDropshipperDetailToRawPatch,
  queryAffiliateProducts,
  topSign
} from "../lib/api-client.mjs";

test("detects whether AliExpress API credentials are configured", () => {
  assert.equal(hasAliExpressApiCredentials({}), false);
  assert.equal(hasAliExpressApiCredentials({ ALIEXPRESS_APP_KEY: "key", ALIEXPRESS_APP_SECRET: "secret" }), true);
});

test("builds a signed TOP API URL without leaking the app secret", () => {
  const request = buildTopApiRequest({
    endpoint: "https://api-sg.aliexpress.com/sync",
    appKey: "123456",
    appSecret: "secret",
    method: "aliexpress.affiliate.product.query",
    params: {
      keywords: "ceramic tray",
      target_currency: "USD"
    },
    timestamp: "2026-06-30 12:00:00"
  });

  assert.equal(request.url.origin, "https://api-sg.aliexpress.com");
  assert.equal(request.url.searchParams.get("method"), "aliexpress.affiliate.product.query");
  assert.equal(request.url.searchParams.get("app_key"), "123456");
  assert.equal(request.url.searchParams.get("keywords"), "ceramic tray");
  assert.equal(request.url.searchParams.has("appSecret"), false);
  assert.equal(request.url.searchParams.get("sign"), topSign(request.params, "secret"));
});

test("uses endpoint, method, and market params from environment", async () => {
  let requestedUrl;
  await assert.rejects(
    queryAffiliateProducts({
      keyword: "ceramic tray",
      categorySlug: "entryway-objects",
      env: {
        ALIEXPRESS_APP_KEY: "key",
        ALIEXPRESS_APP_SECRET: "secret",
        ALIEXPRESS_TOP_ENDPOINT: "https://example.test/sync",
        ALIEXPRESS_METHOD_PRODUCT_QUERY: "custom.product.query",
        ALIEXPRESS_TARGET_CURRENCY: "USD",
        ALIEXPRESS_TARGET_LANGUAGE: "EN",
        ALIEXPRESS_SHIP_TO_COUNTRY: "US"
      },
      fetchImpl: async (url) => {
        requestedUrl = url;
        return {
          ok: false,
          status: 418,
          text: async () => "stop"
        };
      }
    }),
    /AliExpress API HTTP 418/
  );

  assert.equal(requestedUrl.origin, "https://example.test");
  assert.equal(requestedUrl.searchParams.get("method"), "custom.product.query");
  assert.equal(requestedUrl.searchParams.get("target_currency"), "USD");
  assert.equal(requestedUrl.searchParams.get("target_language"), "EN");
  assert.equal(requestedUrl.searchParams.get("ship_to_country"), "US");
});


test("maps affiliate API products into raw review inputs", () => {
  const raw = affiliateProductToRawProduct(
    {
      product_id: "1005001234567890",
      product_title: "Ceramic Tray Small Dish",
      product_main_image_url: "https://ae01.alicdn.com/kf/Sabc.jpg",
      product_small_image_urls: {
        string: ["https://ae01.alicdn.com/kf/Sabc.jpg", "https://ae01.alicdn.com/kf/Sdef.jpg"]
      },
      target_sale_price: "8.52",
      target_sale_price_currency: "USD",
      product_detail_url: "https://www.aliexpress.com/item/1005001234567890.html?aff_fcid=abc"
    },
    {
      keyword: "ceramic tray",
      categorySlug: "entryway-objects"
    }
  );

  assert.equal(raw.sourceUrl, "https://www.aliexpress.com/item/1005001234567890.html");
  assert.equal(raw.title, "Ceramic Tray Small Dish");
  assert.equal(raw.price, 8.52);
  assert.equal(raw.currency, "USD");
  assert.deepEqual(raw.sampleImages, ["https://ae01.alicdn.com/kf/Sabc.jpg", "https://ae01.alicdn.com/kf/Sdef.jpg"]);
  assert.equal(raw.categorySlug, "entryway-objects");
  assert.equal(raw.keyword, "ceramic tray");
});

test("maps dropshipper API SKU data into options and variants", () => {
  const patch = mapDropshipperDetailToRawPatch({
    result: {
      ae_item_sku_info_dtos: {
        ae_item_sku_info_d_t_o: [
          {
            sku_id: "1200001",
            sku_code: "white-small",
            offer_sale_price: "9.99",
            ipm_sku_stock: 22,
            sku_attr: "Color:White;Size:Small",
            sku_img: "https://ae01.alicdn.com/kf/Swhite.jpg"
          },
          {
            sku_id: "1200002",
            sku_code: "green-small",
            offer_sale_price: "10.50",
            ipm_sku_stock: 0,
            sku_attr: "Color:Green;Size:Small"
          }
        ]
      },
      ae_item_properties: {
        ae_item_property: [{ attr_name: "Material", attr_value: "Ceramic" }]
      }
    }
  });

  assert.deepEqual(patch.options, [
    { name: "Color", values: ["White", "Green"] },
    { name: "Size", values: ["Small"] }
  ]);
  assert.equal(patch.variants[0].sku, "white-small");
  assert.deepEqual(patch.variants[0].optionValues, { Color: "White", Size: "Small" });
  assert.equal(patch.variants[1].available, false);
  assert.deepEqual(patch.specifications, [{ name: "Material", value: "Ceramic" }]);
});
