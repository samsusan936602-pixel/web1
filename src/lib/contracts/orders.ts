import type { Money } from "../types";
import type { ShippingAddress } from "./checkout";

export type CustomerOrderSummary = {
  orderId: string;
  orderNumber: string;
  placedAt: string;
  status: "processing" | "packed" | "shipped" | "delivered" | "cancelled";
  total: Money;
  itemCount: number;
  fulfillmentStatus: string;
};

export type TrackingEvent = {
  id: string;
  label: string;
  occurredAt: string;
  location?: string;
  note?: string;
};

export type CustomerOrderDetail = CustomerOrderSummary & {
  lines: Array<{
    productId: string;
    variantId?: string;
    title: string;
    quantity: number;
    price: Money;
  }>;
  shippingAddress: ShippingAddress;
  billingSummary: {
    subtotal: Money;
    shipping: Money;
    tax: Money;
    total: Money;
  };
  trackingEvents: TrackingEvent[];
  supportActions: string[];
};

export type TrackingLookupRequest = {
  email: string;
  orderNumber: string;
};
