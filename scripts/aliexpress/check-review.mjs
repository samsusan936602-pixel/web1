import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

const root = process.cwd();

const { values } = parseArgs({
  options: {
    input: { type: "string", default: "data/aliexpress/review-products.json" }
  }
});

const inputPath = path.resolve(root, values.input);
const payload = JSON.parse(stripBom(await fs.readFile(inputPath, "utf8")));
const products = Array.isArray(payload.products) ? payload.products : [];
const failures = [];

for (const product of products) {
  const prefix = product.slug || product.sourceUrl || "unknown product";

  if (!product.sourceUrl) failures.push(`${prefix}: missing sourceUrl`);
  if (!product.name?.en) failures.push(`${prefix}: missing English name`);
  if (!product.categorySlug || product.categorySlug === "needs-category") failures.push(`${prefix}: missing categorySlug`);
  if (!product.image) failures.push(`${prefix}: missing sample image`);
  if (product.price?.amount === null || product.price?.amount === undefined) failures.push(`${prefix}: missing price`);
  if (product.currency !== "USD") failures.push(`${prefix}: currency is ${product.currency}, review before US store import`);
  if (!Array.isArray(product.specifications) || product.specifications.length === 0) {
    failures.push(`${prefix}: no specifications captured`);
  }
  if (!Array.isArray(product.options) || product.options.length === 0) {
    failures.push(`${prefix}: no SKU option groups captured`);
  }
}

if (failures.length > 0) {
  console.error(`Review check found ${failures.length} issue(s):`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Review check passed for ${products.length} product(s)`);

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
