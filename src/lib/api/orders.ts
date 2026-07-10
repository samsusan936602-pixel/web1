import type { CustomerOrderDetail, CustomerOrderSummary, TrackingLookupRequest, TrackingEvent } from "../contracts/orders";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function getCustomerOrders(): Promise<ApiResult<CustomerOrderSummary[]>> {
  return requestJson("/api/account/orders");
}

export function getCustomerOrder(orderId: string): Promise<ApiResult<CustomerOrderDetail>> {
  return requestJson(`/api/account/orders/${encodeURIComponent(orderId)}`);
}

export function lookupTracking(payload: TrackingLookupRequest): Promise<ApiResult<TrackingEvent[]>> {
  return requestJson("/api/orders/tracking", { method: "POST", body: payload });
}
