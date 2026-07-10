import { importedProducts as products } from "./imported-products";
import { categories } from "./mock-data";
import type { CartItem, CartQuote, Category, LocalizedText, LocaleCode, Money, Product } from "./types";

export function getCategories(): Category[] {
  return categories;
}

export function getProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.isFeatured);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.categorySlug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return products.filter((product) => {
    const searchable = [
      product.name.en,
      product.summary.en,
      product.description.en,
      ...product.details.map((detail) => detail.en),
      product.material.en,
      product.dimensions.en,
      product.care.en,
      product.bestFor.en,
      product.giftNote.en,
      product.family.en
    ].join(" ");

    return searchable.toLowerCase().includes(normalizedQuery);
  });
}

export function tText(text: LocalizedText, locale: string | undefined): string {
  const normalizedLocale: LocaleCode = "en";
  return text[normalizedLocale] ?? text.en;
}

export function formatMoney(money: Money, locale: string | undefined): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currency
  }).format(money.amount);
}

export function createCartQuote(items: CartItem[]): CartQuote {
  const lines = items
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId);

      if (!product || item.quantity < 1) {
        return null;
      }

      const variant = product.variants?.find((candidate) => candidate.id === item.variantId || candidate.sku === item.sku);
      const unitPrice = item.unitPrice ?? (variant ? { amount: variant.price, currency: variant.currency } : product.price);

      return {
        product,
        quantity: item.quantity,
        variantId: item.variantId ?? variant?.id,
        sku: item.sku ?? variant?.sku ?? product.sku,
        selectedOptions: item.selectedOptions ?? variant?.optionValues,
        image: item.image ?? variant?.image ?? product.image,
        unitPrice,
        lineTotal: {
          amount: unitPrice.amount * item.quantity,
          currency: unitPrice.currency
        }
      };
    })
    .filter((line): line is NonNullable<typeof line> => Boolean(line));

  const subtotalAmount = lines.reduce((total, line) => total + line.lineTotal.amount, 0);
  const shippingAmount = subtotalAmount > 120 || subtotalAmount === 0 ? 0 : 12;

  return {
    lines,
    subtotal: { amount: subtotalAmount, currency: "USD" },
    shipping: { amount: shippingAmount, currency: "USD" },
    total: { amount: subtotalAmount + shippingAmount, currency: "USD" }
  };
}
