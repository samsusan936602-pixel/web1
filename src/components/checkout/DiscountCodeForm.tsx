import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { applyDiscountCode } from "@/lib/api/checkout";
import type { DiscountCodeResult } from "@/lib/contracts/checkout";

type DiscountCodeFormProps = {
  draftId: string;
  onApplied: (discount: DiscountCodeResult) => void;
};

export function DiscountCodeForm({ draftId, onApplied }: DiscountCodeFormProps) {
  const { t } = useTranslation("common");
  const [code, setCode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");
    setIsSubmitting(true);
    const result = await applyDiscountCode(draftId, code);
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    sessionStorage.setItem("checkoutDiscount", JSON.stringify(result.data));
    setMessage(t("checkout.discount.accepted", { code: result.data.code }));
    onApplied(result.data);
  };

  return (
    <form className="discount-form" onSubmit={handleSubmit} noValidate>
      <div className="preview-form__field">
        <label htmlFor="discount-code">{t("checkout.discount.label")}</label>
        <input
          id="discount-code"
          name="code"
          type="text"
          value={code}
          aria-invalid={Boolean(fieldErrors.code)}
          onChange={(event) => setCode(event.target.value)}
        />
        {fieldErrors.code ? <p className="preview-form__error">{fieldErrors.code}</p> : null}
      </div>
      <Button type="submit" variant="secondary" disabled={isSubmitting || !draftId}>
        {isSubmitting ? t("checkout.discount.applying") : t("checkout.discount.apply")}
      </Button>
      {message ? <p className={`preview-form__message ${fieldErrors.code ? "preview-form__message--error" : ""}`}>{message}</p> : null}
    </form>
  );
}
