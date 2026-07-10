import type { CheckoutDraft, DiscountCodeResult, PlaceOrderResponse, ShippingAddress, ShippingRate } from "../contracts/checkout";
import type { CartItem, ApiResult } from "../types";
import { requestJson } from "./client";

export function createCheckoutDraft(cartLines: CartItem[], contactEmail: string): Promise<ApiResult<CheckoutDraft>> {
  return requestJson("/api/checkout/create-draft", { method: "POST", body: { cartLines, contactEmail } });
}

export function getShippingRates(draftId: string, shippingAddress: ShippingAddress): Promise<ApiResult<ShippingRate[]>> {
  return requestJson("/api/checkout/shipping-rates", { method: "POST", body: { draftId, shippingAddress } });
}

export function applyDiscountCode(draftId: string, code: string): Promise<ApiResult<DiscountCodeResult>> {
  return requestJson("/api/checkout/apply-discount", { method: "POST", body: { draftId, code } });
}

export function reviewCheckout(draftId: string): Promise<ApiResult<CheckoutDraft>> {
  return requestJson("/api/checkout/review", { method: "POST", body: { draftId } });
}

export function placeOrder(draftId: string): Promise<ApiResult<PlaceOrderResponse>> {
  return requestJson("/api/checkout/place-order", { method: "POST", body: { draftId } });
}
