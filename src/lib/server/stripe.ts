import Stripe from "stripe";
import { createCartQuote, tText } from "@/lib/catalog";
import type { CartItem } from "@/lib/types";

const currency = "usd";
const maxItemQuantity = 20;
let stripeClient: Stripe | undefined;

export function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  stripeClient ??= new Stripe(secretKey);
  return stripeClient;
}

export function getSiteUrl() {
  return (process.env.SITE_URL?.trim() || "https://advaninchone.com").replace(/\/$/, "");
}

export function normalizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) {
    throw new Error("Cart items are required.");
  }

  const items = value.map((item) => {
    if (!item || typeof item !== "object") {
      throw new Error("Invalid cart item.");
    }

    const candidate = item as Record<string, unknown>;
    const productId = typeof candidate.productId === "string" ? candidate.productId : "";
    const variantId = typeof candidate.variantId === "string" ? candidate.variantId : undefined;
    const sku = typeof candidate.sku === "string" ? candidate.sku : undefined;
    const quantity = typeof candidate.quantity === "number" ? candidate.quantity : Number(candidate.quantity);

    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > maxItemQuantity) {
      throw new Error("Invalid cart item.");
    }

    return { productId, variantId, sku, quantity };
  });

  if (items.length === 0 || items.length > 25) {
    throw new Error("Your cart is empty or exceeds the checkout limit.");
  }

  return items;
}

export function createStripeCheckoutLines(items: CartItem[]) {
  const quote = createCartQuote(items);

  if (quote.lines.length !== items.length || quote.lines.length === 0) {
    throw new Error("One or more cart items are unavailable.");
  }

  return {
    quote,
    lineItems: quote.lines.map((line) => ({
      quantity: line.quantity,
      price_data: {
        currency,
        unit_amount: Math.round(line.unitPrice.amount * 100),
        product_data: {
          name: tText(line.product.name, "en"),
          metadata: {
            product_id: line.product.id,
            sku: line.sku ?? ""
          }
        }
      }
    }))
  };
}

export function getShippingOption(shippingAmount: number): Stripe.Checkout.SessionCreateParams.ShippingOption {
  const freeShipping = shippingAmount === 0;

  return {
    shipping_rate_data: {
      type: "fixed_amount",
      fixed_amount: {
        amount: Math.round(shippingAmount * 100),
        currency
      },
      display_name: freeShipping ? "Free standard shipping" : "Standard shipping",
      delivery_estimate: {
        minimum: { unit: "business_day", value: 5 },
        maximum: { unit: "business_day", value: 10 }
      }
    }
  };
}
