import assert from "node:assert/strict";
import test from "node:test";

import { parseVisibleAliExpressPage } from "../lib/web-fallback-parser.mjs";

test("extracts title, HKD price, specifications, and visible option text from a rendered AliExpress page", () => {
  const parsed = parseVisibleAliExpressPage({
    documentTitle:
      "Alloy Ceramic Fruit Tray Creative Decorative Fruit Tray European Style Living Room Decor Ornamental Centerpiece - AliExpress 15",
    h1: "Aliexpress",
    ogTitle:
      "Alloy Ceramic Fruit Tray Creative Decorative Fruit Tray European Style Living Room Decor Ornamental Centerpiece - AliExpress 15",
    bodyText:
      "AliExpress Download the AliExpress app HKD565.62 30% offHKD808.02 Color: L31.2 W23 H33cm Customer Reviews (2) Specifications Material: Ceramic Size: 31.2 x 23 x 33 cm Description Store"
  });

  assert.equal(
    parsed.title,
    "Alloy Ceramic Fruit Tray Creative Decorative Fruit Tray European Style Living Room Decor Ornamental Centerpiece"
  );
  assert.equal(parsed.price, 565.62);
  assert.equal(parsed.currency, "HKD");
  assert.deepEqual(parsed.options, [
    { name: "Color", values: ["L31.2 W23 H33cm"] },
    { name: "Size", values: ["31.2 x 23 x 33 cm"] }
  ]);
  assert.deepEqual(parsed.specifications, [
    { name: "Material", value: "Ceramic" },
    { name: "Size", value: "31.2 x 23 x 33 cm" },
    { name: "Color", value: "L31.2 W23 H33cm" }
  ]);
});
