export const DEFAULT_RATE_ENDPOINT = "https://api.frankfurter.app/latest";
export const FALLBACK_USD_RATES = {
  HKD: { USD: 0.12751 },
  USD: { USD: 1 }
};

export function convertMoneyToUsd({ amount, currency, rates }) {
  const sourceCurrency = String(currency || "USD").toUpperCase();

  if (amount === null || amount === undefined || amount === "") {
    return {
      amount: null,
      currency: "USD",
      sourceCurrency,
      sourceAmount: null,
      exchangeRate: null
    };
  }

  const sourceAmount = Number(amount);

  if (!Number.isFinite(sourceAmount)) {
    return {
      amount: null,
      currency: "USD",
      sourceCurrency,
      sourceAmount: null,
      exchangeRate: null
    };
  }

  if (sourceCurrency === "USD") {
    return {
      amount: roundMoney(sourceAmount),
      currency: "USD",
      sourceCurrency,
      sourceAmount: roundMoney(sourceAmount),
      exchangeRate: 1
    };
  }

  const exchangeRate = Number(rates?.[sourceCurrency]?.USD);
  if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    throw new Error(`Missing USD exchange rate for ${sourceCurrency}`);
  }

  return {
    amount: roundMoney(sourceAmount * exchangeRate),
    currency: "USD",
    sourceCurrency,
    sourceAmount: roundMoney(sourceAmount),
    exchangeRate
  };
}

export function normalizeExchangeRatePayload(payload) {
  const base = String(payload?.base || "").toUpperCase();
  const usd = Number(payload?.rates?.USD);

  if (!base || !Number.isFinite(usd)) {
    throw new Error("Invalid exchange rate payload");
  }

  return {
    [base]: {
      USD: usd
    }
  };
}

export async function fetchUsdExchangeRates({ currencies, fetchImpl = fetch, endpoint = DEFAULT_RATE_ENDPOINT } = {}) {
  const uniqueCurrencies = Array.from(new Set((currencies || []).map((currency) => String(currency).toUpperCase()))).filter(
    (currency) => currency && currency !== "USD"
  );
  const rates = {
    USD: { USD: 1 }
  };

  for (const currency of uniqueCurrencies) {
    const url = new URL(endpoint);
    url.searchParams.set("from", currency);
    url.searchParams.set("to", "USD");
    const response = await fetchImpl(url);
    const text = await response.text();

    if (!response.ok) {
      throw new Error(`Exchange rate HTTP ${response.status}: ${text.slice(0, 200)}`);
    }

    Object.assign(rates, normalizeExchangeRatePayload(JSON.parse(stripBom(text))));
  }

  return rates;
}

export function fallbackUsdExchangeRates({ currencies } = {}) {
  const rates = {
    USD: { USD: 1 }
  };

  for (const currency of currencies || []) {
    const normalizedCurrency = String(currency || "").toUpperCase();
    if (FALLBACK_USD_RATES[normalizedCurrency]) {
      rates[normalizedCurrency] = FALLBACK_USD_RATES[normalizedCurrency];
    }
  }

  return rates;
}

export function roundMoney(value) {
  return Math.round(Number(value) * 100) / 100;
}

function stripBom(value) {
  return String(value ?? "").replace(/^\uFEFF/, "");
}
