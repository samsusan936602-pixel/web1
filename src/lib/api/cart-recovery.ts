import type { CartRecoveryToken } from "../contracts/marketing";
import type { ApiResult, CartItem } from "../types";
import { requestJson } from "./client";

export function createCartRecovery(cartLines: CartItem[]): Promise<ApiResult<CartRecoveryToken>> {
  return requestJson("/api/cart/recovery", { method: "POST", body: { cartLines } });
}
