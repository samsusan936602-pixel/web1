import type { LocalizedText, Money } from "../types";

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductSpec = {
  name: string;
  value: string;
  group: string;
};

export type ProductVariant = {
  id: string;
  sku: string;
  optionValues: Record<string, string>;
  price: Money;
  compareAtPrice?: Money;
  inventoryQuantity: number;
  image: string;
  barcode?: string;
};

export type ProductSourceMetadata = {
  source: "aliexpress" | "manual";
  sourceUrl?: string;
  sourceSku?: string;
  importedAt?: string;
};

export type BackendReadyProduct = {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  galleryImages: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  sourceMetadata?: ProductSourceMetadata;
};
