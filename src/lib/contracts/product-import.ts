export type ProductDraftStatus = "draft" | "needs_review" | "ready_to_publish" | "published" | "rejected";

export type ImportedProductDraft = {
  id?: string;
  sourceUrl: string;
  title: string;
  description: string;
  images: string[];
  options: Array<{ name: string; values: string[] }>;
  variants: Array<{
    sku: string;
    optionValues: Record<string, string>;
    price: number;
    inventoryQuantity: number;
    image?: string;
  }>;
  specs: Array<{ name: string; value: string; group: string }>;
  sourceSku?: string;
  importStatus: ProductDraftStatus;
};

export type ImportWarning = {
  code: string;
  message: string;
  field?: string;
  severity: "info" | "warning" | "error";
};

export type ImportPreviewResponse = {
  draft: ImportedProductDraft;
  warnings: ImportWarning[];
  duplicateCandidates: Array<{ productId: string; sku: string; title: string }>;
};

export type ImportJob = {
  id: string;
  source: "aliexpress" | "manual";
  sourceUrl: string;
  status: "queued" | "running" | "succeeded" | "failed";
  startedAt: string;
  finishedAt?: string;
  importedProductId?: string;
  warnings: ImportWarning[];
};

export type AdminProductRecord = ImportedProductDraft & {
  id: string;
  updatedAt: string;
  publishedAt?: string;
};
