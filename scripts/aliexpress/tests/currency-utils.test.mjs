import assert from "node:assert/strict";
import test from "node:test";

import { convertMoneyToUsd, normalizeExchangeRatePayload } from "../lib/currency-utils.mjs";

test("converts non-USD money to USD with a supplied exchange rate", () => {
  const money = convertMoneyToUsd({
    amount: 78,
    currency: "HKD",
    rates: {
      HKD: { USD: 0.1282 }
    }
  });

  assert.deepEqual(money, {
    amount: 10,
    currency: "USD",
    sourceCurrency: "HKD",
    sourceAmount: 78,
    exchangeRate: 0.1282
  });
});

test("normalizes Frankfurter rate payloads into a lookup table", () => {
  const rates = normalizeExchangeRatePayload({
    amount: 1,
    base: "HKD",
    date: "2026-06-30",
    rates: {
      USD: 0.1288
    }
  });

  assert.deepEqual(rates, {
    HKD: {
      USD: 0.1288
    }
  });
});

test("keeps missing source amounts as null instead of zero", () => {
  const money = convertMoneyToUsd({
    amount: null,
    currency: "USD",
    rates: { USD: { USD: 1 } }
  });

  assert.equal(money.amount, null);
  assert.equal(money.sourceAmount, null);
});
