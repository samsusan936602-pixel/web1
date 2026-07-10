import { createCartQuote } from "./catalog";
import type { CheckoutDraft, DiscountCodeResult, ShippingAddress, ShippingRate } from "./contracts/checkout";
import type { CartItem, Money } from "./types";

type StoredDraft = CheckoutDraft & {
  placedAt?: string;
};

const globalCheckoutStore = globalThis as typeof globalThis & {
  __advaninchOneCheckoutDrafts?: Map<string, StoredDraft>;
};
const drafts = globalCheckoutStore.__advaninchOneCheckoutDrafts ?? new Map<string, StoredDraft>();
globalCheckoutStore.__advaninchOneCheckoutDrafts = drafts;

function money(amount: number): Money {
  return { amount: Number(amount.toFixed(2)), currency: "USD" };
}

function calculateDraft(
  cartLines: CartItem[],
  contactEmail: string,
  draftId: string,
  shippingAddress?: ShippingAddress,
  shippingMethod?: ShippingRate,
  discount?: DiscountCodeResult,
  status: CheckoutDraft["status"] = "draft"
): CheckoutDraft {
  const quote = createCartQuote(cartLines);
  const discountAmount = discount?.accepted ? discount.amount?.amount ?? 0 : 0;
  const shippingAmount = shippingMethod?.price.amount ?? quote.shipping.amount;
  const taxableAmount = Math.max(0, quote.subtotal.amount - discountAmount);
  const taxAmount = taxableAmount * 0.0825;

  return {
    id: draftId,
    cartLines,
    contactEmail,
    shippingAddress,
    shippingMethod,
    discount,
    tax: money(taxAmount),
    total: money(taxableAmount + shippingAmount + taxAmount),
    status
  };
}

export function createStoredCheckoutDraft(cartLines: CartItem[], contactEmail: string): CheckoutDraft {
  const draftId = `draft-${Date.now().toString(36)}`;
  const draft = calculateDraft(cartLines, contactEmail, draftId);
  drafts.set(draftId, draft);
  return draft;
}

export function getStoredCheckoutDraft(draftId: string): CheckoutDraft | undefined {
  return drafts.get(draftId);
}

export function getShippingRatesForDraft(draftId: string, shippingAddress: ShippingAddress): ShippingRate[] | undefined {
  const draft = drafts.get(draftId);

  if (!draft) {
    return undefined;
  }

  const quote = createCartQuote(draft.cartLines);
  const standardAmount = quote.subtotal.amount > 120 ? 0 : 12;

  const rates: ShippingRate[] = [
    {
      id: "standard",
      label: standardAmount === 0 ? "Standard shipping - free over $120" : "Standard shipping",
      price: money(standardAmount),
      estimatedDelivery: "5-7 business days",
      carrier: "Ground parcel"
    },
    {
      id: "express",
      label: "Express shipping",
      price: money(24),
      estimatedDelivery: "2-3 business days",
      carrier: "Priority parcel"
    }
  ];

  const nextDraft = calculateDraft(
    draft.cartLines,
    draft.contactEmail,
    draft.id,
    shippingAddress,
    rates[0],
    draft.discount,
    "draft"
  );
  drafts.set(draftId, nextDraft);

  return rates;
}

export function applyStoredDiscount(draftId: string, code: string): DiscountCodeResult | undefined {
  const draft = drafts.get(draftId);

  if (!draft) {
    return undefined;
  }

  const quote = createCartQuote(draft.cartLines);
  const normalizedCode = code.trim().toUpperCase();
  const discount: DiscountCodeResult = {
    accepted: true,
    code: normalizedCode,
    amount: money(quote.subtotal.amount * 0.1)
  };

  drafts.set(
    draftId,
    calculateDraft(
      draft.cartLines,
      draft.contactEmail,
      draft.id,
      draft.shippingAddress,
      draft.shippingMethod,
      discount,
      "draft"
    )
  );

  return discount;
}

export function setStoredShippingMethod(draftId: string, shippingMethod: ShippingRate): CheckoutDraft | undefined {
  const draft = drafts.get(draftId);

  if (!draft) {
    return undefined;
  }

  const nextDraft = calculateDraft(
    draft.cartLines,
    draft.contactEmail,
    draft.id,
    draft.shippingAddress,
    shippingMethod,
    draft.discount,
    draft.status
  );
  drafts.set(draftId, nextDraft);
  return nextDraft;
}

export function reviewStoredCheckout(draftId: string): CheckoutDraft | undefined {
  const draft = drafts.get(draftId);

  if (!draft) {
    return undefined;
  }

  const nextDraft = calculateDraft(
    draft.cartLines,
    draft.contactEmail,
    draft.id,
    draft.shippingAddress,
    draft.shippingMethod,
    draft.discount,
    "ready_for_review"
  );
  drafts.set(draftId, nextDraft);
  return nextDraft;
}

export function placeStoredOrder(draftId: string) {
  const draft = reviewStoredCheckout(draftId);

  if (!draft) {
    return undefined;
  }

  const quote = createCartQuote(draft.cartLines);
  const orderId = `VC-${Date.now().toString(36).toUpperCase()}`;
  drafts.set(draftId, { ...draft, status: "placed", placedAt: new Date().toISOString() });

  return {
    orderId,
    confirmationNumber: orderId.replace("VC-", "CONF-"),
    email: draft.contactEmail,
    totals: {
      subtotal: quote.subtotal,
      shipping: draft.shippingMethod?.price ?? quote.shipping,
      tax: draft.tax,
      total: draft.total
    }
  };
}
