import type { AdminProductRecord, ImportedProductDraft, ImportJob, ImportPreviewResponse } from "../contracts/product-import";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function previewProductImport(sourceUrl: string): Promise<ApiResult<ImportPreviewResponse>> {
  return requestJson("/api/admin/import-products/preview", { method: "POST", body: { sourceUrl } });
}

export function commitProductImport(draft: ImportedProductDraft): Promise<ApiResult<ImportJob>> {
  return requestJson("/api/admin/import-products/commit", { method: "POST", body: draft });
}

export function getImportHistory(): Promise<ApiResult<ImportJob[]>> {
  return requestJson("/api/admin/import-history");
}

export function getAdminProducts(): Promise<ApiResult<AdminProductRecord[]>> {
  return requestJson("/api/admin/products");
}

export function saveAdminProduct(product: ImportedProductDraft & { id?: string }): Promise<ApiResult<AdminProductRecord>> {
  return requestJson(product.id ? `/api/admin/products/${encodeURIComponent(product.id)}` : "/api/admin/products", {
    method: product.id ? "PUT" : "POST",
    body: product
  });
}
