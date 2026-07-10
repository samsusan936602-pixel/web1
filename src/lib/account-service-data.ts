import { getProducts } from "./catalog";
import type { CustomerAddress, WishlistItem } from "./contracts/customer";
import type { CustomerOrderDetail, CustomerOrderSummary, TrackingEvent } from "./contracts/orders";

export const mockAddresses: CustomerAddress[] = [
  {
    id: "addr-home",
    name: "Home",
    firstName: "Avery",
    lastName: "Stone",
    address1: "18 Linden Lane",
    address2: "Apt 4B",
    city: "Portland",
    state: "OR",
    postalCode: "97205",
    country: "United States",
    phone: "503-555-0188",
    isDefault: true
  }
];

export const mockWishlist: WishlistItem[] = [
  { productId: "prod-ceramic-landing-tray", variantId: "1005002726349730-standard", addedAt: "2026-06-30T10:00:00.000Z" },
  { productId: "prod-opal-glass-table-lamp", variantId: "1005006320129454-standard", addedAt: "2026-06-30T10:12:00.000Z" }
];

export const mockTrackingEvents: TrackingEvent[] = [
  { id: "trk-packed", label: "Packed at studio", occurredAt: "2026-06-30T09:00:00.000Z", location: "Portland, OR" },
  { id: "trk-carrier", label: "Carrier label created", occurredAt: "2026-06-30T13:35:00.000Z", location: "Portland, OR" },
  { id: "trk-transit", label: "In transit", occurredAt: "2026-07-01T08:20:00.000Z", location: "Troutdale, OR" }
];

export function getMockOrders(): CustomerOrderSummary[] {
  return [
    {
      orderId: "order-aone-1001",
      orderNumber: "VC-1001",
      placedAt: "2026-06-28T16:30:00.000Z",
      status: "shipped",
      total: { amount: 127, currency: "USD" },
      itemCount: 2,
      fulfillmentStatus: "Partially in transit"
    },
    {
      orderId: "order-aone-1000",
      orderNumber: "VC-1000",
      placedAt: "2026-06-12T12:04:00.000Z",
      status: "delivered",
      total: { amount: 74, currency: "USD" },
      itemCount: 1,
      fulfillmentStatus: "Delivered"
    }
  ];
}

export function getMockOrderDetail(orderId: string): CustomerOrderDetail | undefined {
  const order = getMockOrders().find((candidate) => candidate.orderId === orderId || candidate.orderNumber === orderId);
  if (!order) return undefined;
  const products = getProducts().slice(0, order.itemCount);

  return {
    ...order,
    lines: products.map((product) => ({
      productId: product.id,
      variantId: product.variants?.[0]?.id ?? product.variants?.[0]?.sku ?? product.sku ?? `${product.id}-standard`,
      title: product.name.en,
      quantity: 1,
      price: product.price
    })),
    shippingAddress: {
      firstName: mockAddresses[0].firstName,
      lastName: mockAddresses[0].lastName,
      address1: mockAddresses[0].address1,
      address2: mockAddresses[0].address2,
      city: mockAddresses[0].city,
      state: mockAddresses[0].state,
      postalCode: mockAddresses[0].postalCode,
      country: mockAddresses[0].country,
      phone: mockAddresses[0].phone ?? ""
    },
    billingSummary: {
      subtotal: { amount: Math.max(order.total.amount - 12, 0), currency: "USD" },
      shipping: { amount: 0, currency: "USD" },
      tax: { amount: 12, currency: "USD" },
      total: order.total
    },
    trackingEvents: mockTrackingEvents,
    supportActions: ["Start a return", "Contact Us", "Download invoice"]
  };
}
