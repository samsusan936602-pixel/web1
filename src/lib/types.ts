export type LocaleCode = "en";

export type LocalizedText = {
  en: string;
};

export type Money = {
  amount: number;
  currency: "USD";
};

export type ProductSpecification = {
  name: string;
  value: string;
  group?: string;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductVariant = {
  id?: string;
  sku: string;
  optionValues: Record<string, string>;
  price: number;
  currency: "USD";
  image: string;
  available: boolean;
  compareAtPrice?: number;
  inventoryQuantity?: number;
  barcode?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
};

export type Product = {
  id: string;
  slug: string;
  categorySlug: string;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  details: LocalizedText[];
  material: LocalizedText;
  dimensions: LocalizedText;
  care: LocalizedText;
  bestFor: LocalizedText;
  giftNote: LocalizedText;
  family: LocalizedText;
  price: Money;
  image: string;
  galleryImages?: string[];
  palette: string;
  isFeatured?: boolean;
  sku?: string;
  specifications?: ProductSpecification[];
  options?: ProductOption[];
  variants?: ProductVariant[];
  sourceMetadata?: {
    source: "aliexpress" | "manual";
    sourceUrl?: string;
    sourceSku?: string;
    importedAt?: string;
  };
};

export type CartItem = {
  productId: string;
  quantity: number;
  variantId?: string;
  sku?: string;
  selectedOptions?: Record<string, string>;
  unitPrice?: Money;
  image?: string;
};

export type ApiResponse<T> = {
  ok: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
};

export type ApiSuccess<T> = { ok: true; data: T };

export type ApiFailure = {
  ok: false;
  error: {
    code:
      | "validation_error"
      | "unauthorized"
      | "not_found"
      | "conflict"
      | "rate_limited"
      | "expired"
      | "server_error";
    message: string;
    fieldErrors?: Record<string, string>;
  };
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export type CartLine = {
  product: Product;
  quantity: number;
  variantId?: string;
  sku?: string;
  selectedOptions?: Record<string, string>;
  image?: string;
  unitPrice: Money;
  lineTotal: Money;
};

export type CartQuote = {
  lines: CartLine[];
  subtotal: Money;
  shipping: Money;
  total: Money;
};
