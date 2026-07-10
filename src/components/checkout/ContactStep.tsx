import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { createCheckoutDraft } from "@/lib/api/checkout";

export function ContactStep() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const { items, quote } = useCart();
  const [contactEmail, setContactEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");

    if (items.length === 0) {
      setMessage(t("checkout.emptyCart"));
      return;
    }

    setIsSubmitting(true);
    const result = await createCheckoutDraft(items, contactEmail);
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    sessionStorage.setItem("checkoutDraftId", result.data.id);
    sessionStorage.setItem("checkoutContactEmail", result.data.contactEmail);
    await router.push("/checkout/shipping", "/en/checkout/shipping", { locale: false });
  };

  return (
    <form className="preview-form checkout-form" onSubmit={handleSubmit} noValidate>
      <span className="section-label">{t("checkout.contact.label")}</span>
      <h1>{t("checkout.contact.title")}</h1>
      <p className="muted">{t("checkout.contact.intro")}</p>
      <div className="preview-form__field">
        <label htmlFor="checkout-contact-email">{t("checkout.contact.email")}</label>
        <input
          id="checkout-contact-email"
          name="contactEmail"
          type="email"
          autoComplete="email"
          value={contactEmail}
          aria-invalid={Boolean(fieldErrors.contactEmail)}
          onChange={(event) => setContactEmail(event.target.value)}
        />
        {fieldErrors.contactEmail ? <p className="preview-form__error">{fieldErrors.contactEmail}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting || quote.lines.length === 0}>
        {isSubmitting ? t("checkout.contact.creating") : t("checkout.contact.continue")}
      </Button>
      {message ? <p className={`preview-form__message ${fieldErrors.contactEmail || items.length === 0 ? "preview-form__message--error" : ""}`}>{message}</p> : null}
    </form>
  );
}
