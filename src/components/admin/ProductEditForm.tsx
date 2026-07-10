import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { saveAdminProduct } from "@/lib/api/product-import";
import type { AdminProductRecord, ImportedProductDraft, ImportWarning } from "@/lib/contracts/product-import";
import { ImportWarningList } from "./ImportWarningList";
import { ProductImageManager } from "./ProductImageManager";
import { VariantMatrixEditor } from "./VariantMatrixEditor";

type ProductEditFormProps = {
  initialDraft: AdminProductRecord;
};

export function ProductEditForm({ initialDraft }: ProductEditFormProps) {
  const [draft, setDraft] = useState<ImportedProductDraft>(initialDraft);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const readinessWarnings = useMemo<ImportWarning[]>(() => {
    const warnings: ImportWarning[] = [];
    if (draft.images.length === 0) warnings.push({ code: "missing_images", message: "Add at least one product image before publish.", field: "images", severity: "error" });
    if (draft.variants.some((variant) => !variant.sku.trim())) warnings.push({ code: "missing_sku", message: "Every variant needs a SKU before publishing.", field: "variants.sku", severity: "error" });
    if (new Set(draft.variants.map((variant) => variant.sku)).size !== draft.variants.length) {
      warnings.push({ code: "duplicate_sku", message: "Duplicate SKU values must be resolved before publish.", field: "variants.sku", severity: "error" });
    }
    return warnings;
  }, [draft.images.length, draft.variants]);

  const isPublishReady = readinessWarnings.every((warning) => warning.severity !== "error");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");
    setIsSubmitting(true);
    const result = await saveAdminProduct({ ...draft, importStatus: isPublishReady ? "ready_to_publish" : "needs_review" });
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    setDraft(result.data);
    setMessage("Draft saved. Publish readiness checklist has been recalculated.");
  };

  return (
    <form className="preview-form admin-edit-form" onSubmit={handleSubmit} noValidate>
      <p className="preview-form__notice">Backend handoff: save draft changes, variant matrix, image ordering, and publish readiness in one admin product payload.</p>
      <div className="review-form__grid">
        <div className="preview-form__field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={draft.title} aria-invalid={Boolean(fieldErrors.title)} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
        </div>
        <div className="preview-form__field">
          <label htmlFor="sourceSku">Source SKU</label>
          <input id="sourceSku" name="sourceSku" value={draft.sourceSku ?? ""} onChange={(event) => setDraft({ ...draft, sourceSku: event.target.value })} />
        </div>
      </div>
      <div className="preview-form__field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
      </div>
      <ProductImageManager images={draft.images} onChange={(images) => setDraft({ ...draft, images })} />
      <VariantMatrixEditor variants={draft.variants} onChange={(variants) => setDraft({ ...draft, variants })} />
      <section className="admin-readiness">
        <h3>publish readiness checklist</h3>
        <ImportWarningList warnings={readinessWarnings} />
        <p className={isPublishReady ? "preview-form__message" : "preview-form__message preview-form__message--error"}>
          {isPublishReady ? "Ready to publish after staff review." : "Missing SKU blocks publish readiness until fixed."}
        </p>
      </section>
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save draft"}</Button>
      {message ? <p className={Object.keys(fieldErrors).length ? "preview-form__message preview-form__message--error" : "preview-form__message"}>{message}</p> : null}
    </form>
  );
}
