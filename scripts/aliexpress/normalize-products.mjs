import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { convertMoneyToUsd, fallbackUsdExchangeRates, fetchUsdExchangeRates } from "./lib/currency-utils.mjs";
import { rawProductToReviewProduct, reviewProductsToCsv } from "./lib/review-normalizer.mjs";

const root = process.cwd();

const { values } = parseArgs({
  options: {
    input: { type: "string", default: "data/aliexpress/raw" },
    output: { type: "string", default: "data/aliexpress/review-products.json" },
    csv: { type: "string", default: "data/aliexpress/review-products.csv" }
  }
});

const inputDir = path.resolve(root, values.input);
const outputJson = path.resolve(root, values.output);
const outputCsv = path.resolve(root, values.csv);
const files = (await fs.readdir(inputDir))
  .filter((file) => file.endsWith(".json") && file !== "session-summary.json")
  .sort();

const products = [];

for (const file of files) {
  const filePath = path.join(inputDir, file);
  const raw = JSON.parse(stripBom(await fs.readFile(filePath, "utf8")));
  products.push(rawProductToReviewProduct(raw));
}

let exchangeRates = { USD: { USD: 1 } };
try {
  exchangeRates = await fetchUsdExchangeRates({
    currencies: products.map((product) => product.price?.currency)
  });
  for (const product of products) {
    const converted = convertMoneyToUsd({
      amount: product.price?.amount,
      currency: product.price?.currency,
      rates: exchangeRates
    });

    if (converted.amount !== null) {
      product.sourcePrice = {
        amount: converted.sourceAmount,
        currency: converted.sourceCurrency
      };
      product.exchangeRateToUsd = converted.exchangeRate;
      product.price = {
        amount: converted.amount,
        currency: "USD"
      };
      product.currency = "USD";
      product.needsReview = product.needsReview.filter((item) => item !== "currency");
    }
  }
} catch (error) {
  console.warn(`[rates] ${error.message}`);
  exchangeRates = fallbackUsdExchangeRates({
    currencies: products.map((product) => product.price?.currency)
  });
  for (const product of products) {
    const converted = convertMoneyToUsd({
      amount: product.price?.amount,
      currency: product.price?.currency,
      rates: exchangeRates
    });

    if (converted.amount !== null) {
      product.sourcePrice = {
        amount: converted.sourceAmount,
        currency: converted.sourceCurrency
      };
      product.exchangeRateToUsd = converted.exchangeRate;
      product.price = {
        amount: converted.amount,
        currency: "USD"
      };
      product.currency = "USD";
      product.needsReview = product.needsReview.filter((item) => item !== "currency");
    }
  }
}

await fs.mkdir(path.dirname(outputJson), { recursive: true });
await fs.writeFile(outputJson, `${JSON.stringify({ products, exchangeRates }, null, 2)}\n`, "utf8");
await fs.writeFile(outputCsv, reviewProductsToCsv(products), "utf8");

const needsReviewCount = products.filter((product) => product.needsReview.length > 0).length;
console.log(`[done] normalized ${products.length} products`);
console.log(`[review] ${needsReviewCount} products need manual review before import`);
console.log(`[json] ${outputJson}`);
console.log(`[csv] ${outputCsv}`);

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
