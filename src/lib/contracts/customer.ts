import type { Money } from "../types";

export type CustomerAddress = {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
};

export type WishlistItem = {
  productId: string;
  variantId?: string;
  addedAt: string;
};

export type CustomerSummary = {
  customerId: string;
  email: string;
  firstName: string;
  lastName: string;
  acceptsMarketing: boolean;
  defaultAddress?: CustomerAddress;
  wishlistCount: number;
  lifetimeSpend: Money;
};
