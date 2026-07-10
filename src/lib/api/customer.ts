import type { CustomerAddress, CustomerSummary, WishlistItem } from "../contracts/customer";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function getCustomerSummary(): Promise<ApiResult<CustomerSummary>> {
  return requestJson("/api/account/me");
}

export function getCustomerAddresses(): Promise<ApiResult<CustomerAddress[]>> {
  return requestJson("/api/account/addresses");
}

export function saveCustomerAddress(payload: CustomerAddress): Promise<ApiResult<CustomerAddress>> {
  return requestJson("/api/account/addresses", { method: "POST", body: payload });
}

export function getWishlist(): Promise<ApiResult<WishlistItem[]>> {
  return requestJson("/api/account/wishlist");
}

export function updateWishlist(payload: WishlistItem[]): Promise<ApiResult<WishlistItem[]>> {
  return requestJson("/api/account/wishlist", { method: "POST", body: payload });
}
