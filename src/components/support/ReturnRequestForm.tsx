import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { submitReturnRequest } from "@/lib/api/support";

type ReturnFieldErrors = Partial<Record<"orderNumber" | "email" | "reason" | "lineItem" | "imageFileName", string>>;

const initialFieldErrors: ReturnFieldErrors = {};

export function ReturnRequestForm() {
  const { t } = useTranslation("common");
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [lineItem, setLineItem] = useState("");
  const [imageFileName, setImageFileName] = useState("");
  const [notes, setNotes] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ReturnFieldErrors>(initialFieldErrors);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    setFieldErrors(initialFieldErrors);

    const result = await submitReturnRequest({
      orderNumber,
      email,
      reason,
      notes,
      lineItems: lineItem.trim() ? [{ lineId: lineItem.trim(), quantity: 1 }] : [],
      imageUploads: imageFileName.trim()
        ? [
            {
              fileName: imageFileName.trim(),
              contentType: "image/jpeg",
              size: 1
            }
          ]
        : []
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setIsError(true);
      setFieldErrors((result.error.fieldErrors ?? {}) as ReturnFieldErrors);
      setMessage(result.error.message);
      return;
    }

    setIsError(false);
    setMessage(t("pages.returns.form.success", { requestId: result.data.requestId }));
  };

  return (
    <form className="preview-form" onSubmit={handleSubmit} noValidate>
      <p className="preview-form__notice">{t("pages.returns.form.notice")}</p>
      <div className="preview-form__field">
        <label htmlFor="return-order-number">{t("pages.returns.form.orderNumber")}</label>
        <input
          id="return-order-number"
          name="orderNumber"
          type="text"
          autoComplete="off"
          value={orderNumber}
          aria-invalid={Boolean(fieldErrors.orderNumber)}
          onChange={(event) => setOrderNumber(event.target.value)}
        />
        {fieldErrors.orderNumber ? <p className="preview-form__error">{fieldErrors.orderNumber}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="return-email">{t("pages.returns.form.email")}</label>
        <input
          id="return-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(fieldErrors.email)}
          onChange={(event) => setEmail(event.target.value)}
        />
        {fieldErrors.email ? <p className="preview-form__error">{fieldErrors.email}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="return-reason">{t("pages.returns.form.reason")}</label>
        <select id="return-reason" name="reason" value={reason} aria-invalid={Boolean(fieldErrors.reason)} onChange={(event) => setReason(event.target.value)}>
          <option value="">{t("pages.returns.form.reasonPlaceholder")}</option>
          <option value="scale">{t("pages.returns.form.reasonScale")}</option>
          <option value="damage">{t("pages.returns.form.reasonDamage")}</option>
          <option value="gift">{t("pages.returns.form.reasonGift")}</option>
        </select>
        {fieldErrors.reason ? <p className="preview-form__error">{fieldErrors.reason}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="return-line-item">{t("pages.returns.form.lineItem")}</label>
        <input
          id="return-line-item"
          name="lineItem"
          type="text"
          value={lineItem}
          aria-invalid={Boolean(fieldErrors.lineItem)}
          onChange={(event) => setLineItem(event.target.value)}
        />
        {fieldErrors.lineItem ? <p className="preview-form__error">{fieldErrors.lineItem}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="return-image-file-name">{t("pages.returns.form.imageFileName")}</label>
        <input
          id="return-image-file-name"
          name="imageFileName"
          type="text"
          value={imageFileName}
          aria-invalid={Boolean(fieldErrors.imageFileName)}
          onChange={(event) => setImageFileName(event.target.value)}
        />
        {fieldErrors.imageFileName ? <p className="preview-form__error">{fieldErrors.imageFileName}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="return-notes">{t("pages.returns.form.notes")}</label>
        <textarea id="return-notes" name="notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("pages.returns.form.submitting") : t("pages.returns.form.submit")}
      </Button>
      {message ? (
        <p className={`preview-form__message ${isError ? "preview-form__message--error" : ""}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
