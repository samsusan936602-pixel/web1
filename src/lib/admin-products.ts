import { getProducts } from "./catalog";
import type { AdminProductRecord, ImportedProductDraft, ImportJob, ImportWarning } from "./contracts/product-import";

export function createImportPreview(sourceUrl: string) {
  const normalizedUrl = sourceUrl.trim();
  const product = getProducts()[0];
  const sourceSku = normalizedUrl.match(/(\d{8,})/)?.[1] ?? "";
  const images = Array.from(new Set([product.image, ...(product.galleryImages ?? []), ...(product.variants ?? []).map((variant) => variant.image)].filter(Boolean))).slice(0, 4);
  const draft: ImportedProductDraft = {
    sourceUrl: normalizedUrl,
    title: product.name.en,
    description: product.description.en,
    images,
    options: product.options?.length ? product.options : [{ name: "Style", values: ["Standard"] }],
    variants: (product.variants?.length ? product.variants : [{ sku: product.sku ?? "", optionValues: { Style: "Standard" }, price: product.price.amount, currency: "USD" as const, image: product.image, available: true, inventoryQuantity: 24 }]).map((variant) => ({
      sku: variant.sku,
      optionValues: variant.optionValues,
      price: variant.price,
      inventoryQuantity: inventoryQuantityForVariant(variant),
      image: variant.image
    })),
    specs: (product.specifications?.length ? product.specifications : [{ name: "Source", value: "AliExpress public product page", group: "Import" }]).map((spec) => ({
      name: spec.name,
      value: spec.value,
      group: spec.group ?? "General"
    })),
    sourceSku,
    importStatus: "needs_review"
  };

  const warnings = detectImportWarnings(draft);

  return {
    draft,
    warnings,
    duplicateCandidates: sourceSku
      ? getProducts()
          .filter((candidate) => candidate.sku === sourceSku || candidate.variants?.some((variant) => variant.sku.includes(sourceSku)))
          .slice(0, 3)
          .map((candidate) => ({ productId: candidate.id, sku: candidate.sku ?? candidate.variants?.[0]?.sku ?? "", title: candidate.name.en }))
      : []
  };
}

export function detectImportWarnings(draft: ImportedProductDraft): ImportWarning[] {
  const warnings: ImportWarning[] = [];
  if (draft.images.length === 0) warnings.push({ code: "missing_images", message: "No sample images were normalized from the source page.", field: "images", severity: "error" });
  if (!draft.sourceSku) warnings.push({ code: "missing_sku", message: "Source SKU was not detected from the product URL.", field: "sourceSku", severity: "error" });
  if (draft.options.some((option) => !option.name.trim())) warnings.push({ code: "missing_option_names", message: "Every option group needs a stable name.", field: "options.name", severity: "warning" });
  const variantSkus = draft.variants.map((variant) => variant.sku).filter(Boolean);
  if (variantSkus.length !== draft.variants.length) warnings.push({ code: "missing_sku", message: "Every variant must have a SKU.", field: "variants.sku", severity: "error" });
  if (new Set(variantSkus).size !== variantSkus.length) warnings.push({ code: "duplicate_sku", message: "Duplicate SKU values were found in the variant matrix.", field: "variants.sku", severity: "error" });
  if (new Set(draft.images).size !== draft.images.length) warnings.push({ code: "duplicate_image", message: "Duplicate sample images should be removed before publish.", field: "images", severity: "warning" });
  return warnings;
}

export function getMockAdminProducts(): AdminProductRecord[] {
  return getProducts().slice(0, 6).map((product, index) => ({
    id: product.id,
    sourceUrl: product.sourceMetadata?.sourceUrl ?? `https://www.aliexpress.us/item/${product.sku ?? `100500000000${index}`}.html`,
    title: product.name.en,
    description: product.description.en,
    images: Array.from(new Set([product.image, ...(product.galleryImages ?? []), ...(product.variants ?? []).map((variant) => variant.image)].filter(Boolean))).slice(0, 4),
    options: product.options ?? [{ name: "Style", values: ["Standard"] }],
    variants: (product.variants?.length ? product.variants : [{ sku: product.sku ?? `${product.id}-standard`, optionValues: { Style: "Standard" }, price: product.price.amount, currency: "USD" as const, image: product.image, available: true, inventoryQuantity: 24 }]).map((variant) => ({
      sku: variant.sku,
      optionValues: variant.optionValues,
      price: variant.price,
      inventoryQuantity: inventoryQuantityForVariant(variant),
      image: variant.image
    })),
    specs: (product.specifications ?? []).map((spec) => ({ name: spec.name, value: spec.value, group: spec.group ?? "General" })),
    sourceSku: product.sku ?? product.variants?.[0]?.sku ?? "",
    importStatus: index % 3 === 0 ? "ready_to_publish" : "needs_review",
    updatedAt: new Date(Date.UTC(2026, 5, 30, 9 + index, 0, 0)).toISOString()
  }));
}

function inventoryQuantityForVariant(variant: { available: boolean; inventoryQuantity?: number }) {
  return typeof variant.inventoryQuantity === "number" ? variant.inventoryQuantity : variant.available ? 24 : 0;
}

export function getMockImportHistory(): ImportJob[] {
  return [
    {
      id: "import-1005002726349730",
      source: "aliexpress",
      sourceUrl: "https://www.aliexpress.us/item/1005002726349730.html",
      status: "succeeded",
      startedAt: "2026-06-30T08:15:00.000Z",
      finishedAt: "2026-06-30T08:16:20.000Z",
      importedProductId: "prod-ceramic-landing-tray",
      warnings: []
    },
    {
      id: "import-missing-sku",
      source: "aliexpress",
      sourceUrl: "https://www.aliexpress.us/item/missing-sku.html",
      status: "failed",
      startedAt: "2026-06-30T09:05:00.000Z",
      finishedAt: "2026-06-30T09:06:02.000Z",
      warnings: [{ code: "missing_sku", message: "Source SKU was not detected.", field: "sourceSku", severity: "error" }]
    }
  ];
}
