import type { CartItem, Money } from "../types";

export type ShippingAddress = {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
};

export type ShippingRate = {
  id: string;
  label: string;
  price: Money;
  estimatedDelivery: string;
  carrier: string;
};

export type DiscountCodeResult = {
  accepted: boolean;
  code: string;
  amount?: Money;
  reason?: string;
};

export type CheckoutDraft = {
  id: string;
  cartLines: CartItem[];
  contactEmail: string;
  shippingAddress?: ShippingAddress;
  shippingMethod?: ShippingRate;
  discount?: DiscountCodeResult;
  tax: Money;
  total: Money;
  status: "draft" | "ready_for_review" | "placed" | "expired";
};

export type CreateCheckoutDraftRequest = {
  cartLines: CartItem[];
  contactEmail: string;
};

export type ShippingRatesRequest = {
  draftId: string;
  shippingAddress: ShippingAddress;
};

export type ApplyDiscountRequest = {
  draftId: string;
  code: string;
};

export type ReviewCheckoutRequest = {
  draftId: string;
};

export type PlaceOrderRequest = {
  draftId: string;
};

export type PlaceOrderResponse = {
  orderId: string;
  confirmationNumber: string;
  email: string;
  totals: {
    subtotal: Money;
    shipping: Money;
    tax: Money;
    total: Money;
  };
};
