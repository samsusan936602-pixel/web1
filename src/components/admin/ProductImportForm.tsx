import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/Button";
import { ImportPreviewResponse } from "@/lib/contracts/product-import";
import { previewProductImport } from "@/lib/api/product-import";
import { ProductImportPreview } from "./ProductImportPreview";

export function ProductImportForm() {
  const [sourceUrl, setSourceUrl] = useState("https://www.aliexpress.us/item/1005002726349730.html");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState<ImportPreviewResponse | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");

    if (!sourceUrl.trim()) {
      setFieldErrors({ sourceUrl: "Enter an AliExpress product URL." });
      return;
    }

    setIsSubmitting(true);
    const result = await previewProductImport(sourceUrl.trim());
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    setPreview(result.data);
    setMessage("Import preview normalized. Review warnings before saving a draft.");
  };

  return (
    <div className="admin-stack">
      <form className="preview-form" onSubmit={handleSubmit} noValidate>
        <p className="preview-form__notice">Backend handoff: submit source URL to product import preview and keep the normalized draft shape stable.</p>
        <div className="preview-form__field">
          <label htmlFor="sourceUrl">AliExpress product URL</label>
          <input
            id="sourceUrl"
            name="sourceUrl"
            type="url"
            value={sourceUrl}
            aria-invalid={Boolean(fieldErrors.sourceUrl)}
            onChange={(event) => setSourceUrl(event.target.value)}
          />
          {fieldErrors.sourceUrl ? <p className="preview-form__error">{fieldErrors.sourceUrl}</p> : null}
        </div>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Previewing..." : "Preview import"}</Button>
        {message ? <p className={fieldErrors.sourceUrl ? "preview-form__message preview-form__message--error" : "preview-form__message"}>{message}</p> : null}
      </form>
      <ProductImportPreview preview={preview} />
    </div>
  );
}
