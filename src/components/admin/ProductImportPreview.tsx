import Image from "next/image";
import type { ImportPreviewResponse } from "@/lib/contracts/product-import";
import { ImportWarningList } from "./ImportWarningList";

type ProductImportPreviewProps = {
  preview: ImportPreviewResponse | null;
};

export function ProductImportPreview({ preview }: ProductImportPreviewProps) {
  if (!preview) {
    return null;
  }

  return (
    <section className="admin-panel">
      <div className="section-heading">
        <div>
          <span className="section-label">Normalized draft</span>
          <h2>{preview.draft.title}</h2>
          <p>{preview.draft.description}</p>
        </div>
      </div>
      <ImportWarningList warnings={preview.warnings} />
      <div className="admin-preview-grid">
        <div className="admin-image-grid">
          {preview.draft.images.map((image) => (
            <div className="admin-image-tile" key={image}>
              <Image src={image} alt="" fill sizes="160px" />
            </div>
          ))}
        </div>
        <div className="admin-data-grid">
          <article>
            <h3>Options</h3>
            {preview.draft.options.map((option) => (
              <p key={option.name}>
                <strong>{option.name}:</strong> {option.values.join(", ")}
              </p>
            ))}
          </article>
          <article>
            <h3>Variants</h3>
            {preview.draft.variants.map((variant) => (
              <p key={variant.sku}>
                <strong>{variant.sku || "Missing SKU"}</strong> ${variant.price} · {variant.inventoryQuantity} units
              </p>
            ))}
          </article>
          <article>
            <h3>Specifications</h3>
            {preview.draft.specs.map((spec) => (
              <p key={`${spec.group}-${spec.name}`}>
                <strong>{spec.group} / {spec.name}:</strong> {spec.value}
              </p>
            ))}
          </article>
          <article>
            <h3>Duplicate candidates</h3>
            {preview.duplicateCandidates.length ? (
              preview.duplicateCandidates.map((candidate) => (
                <p key={candidate.productId}>{candidate.sku} · {candidate.title}</p>
              ))
            ) : (
              <p>No duplicate SKU candidates found.</p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
