import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { submitSupportRequest } from "@/lib/api/support";
import type { SupportRequest } from "@/lib/contracts/support";

type SupportFieldErrors = Partial<Record<"topic" | "name" | "email" | "orderNumber" | "message", string>>;

const initialFieldErrors: SupportFieldErrors = {};

export function SupportRequestForm() {
  const { t } = useTranslation("common");
  const [topic, setTopic] = useState<SupportRequest["topic"] | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [fieldErrors, setFieldErrors] = useState<SupportFieldErrors>(initialFieldErrors);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    setFieldErrors(initialFieldErrors);

    const result = await submitSupportRequest({
      topic: topic || "product",
      name,
      email,
      orderNumber,
      message: messageBody
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setIsError(true);
      setFieldErrors((result.error.fieldErrors ?? {}) as SupportFieldErrors);
      setMessage(result.error.message);
      return;
    }

    setIsError(false);
    setMessage(t("pages.contactSupport.form.success", { requestId: result.data.requestId }));
  };

  return (
    <form className="preview-form" onSubmit={handleSubmit} noValidate>
      <p className="preview-form__notice">{t("pages.contactSupport.form.notice")}</p>
      <div className="preview-form__field">
        <label htmlFor="support-topic">{t("pages.contactSupport.form.topic")}</label>
        <select id="support-topic" name="topic" value={topic} aria-invalid={Boolean(fieldErrors.topic)} onChange={(event) => setTopic(event.target.value as SupportRequest["topic"])}>
          <option value="">{t("pages.contactSupport.form.topicPlaceholder")}</option>
          <option value="product">{t("pages.contactSupport.form.topicProduct")}</option>
          <option value="order">{t("pages.contactSupport.form.topicOrder")}</option>
          <option value="accessibility">{t("pages.contactSupport.form.topicAccessibility")}</option>
          <option value="wholesale">{t("pages.contactSupport.form.topicWholesale")}</option>
          <option value="returns">{t("pages.contactSupport.form.topicReturns")}</option>
        </select>
        {fieldErrors.topic ? <p className="preview-form__error">{fieldErrors.topic}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="support-name">{t("pages.contactSupport.form.name")}</label>
        <input id="support-name" name="name" type="text" autoComplete="name" value={name} aria-invalid={Boolean(fieldErrors.name)} onChange={(event) => setName(event.target.value)} />
        {fieldErrors.name ? <p className="preview-form__error">{fieldErrors.name}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="support-email">{t("pages.contactSupport.form.email")}</label>
        <input id="support-email" name="email" type="email" autoComplete="email" value={email} aria-invalid={Boolean(fieldErrors.email)} onChange={(event) => setEmail(event.target.value)} />
        {fieldErrors.email ? <p className="preview-form__error">{fieldErrors.email}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="support-order-number">{t("pages.contactSupport.form.orderNumber")}</label>
        <input id="support-order-number" name="orderNumber" type="text" autoComplete="off" value={orderNumber} aria-invalid={Boolean(fieldErrors.orderNumber)} onChange={(event) => setOrderNumber(event.target.value)} />
        {fieldErrors.orderNumber ? <p className="preview-form__error">{fieldErrors.orderNumber}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor="support-message">{t("pages.contactSupport.form.message")}</label>
        <textarea id="support-message" name="message" value={messageBody} aria-invalid={Boolean(fieldErrors.message)} onChange={(event) => setMessageBody(event.target.value)} />
        {fieldErrors.message ? <p className="preview-form__error">{fieldErrors.message}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("pages.contactSupport.form.submitting") : t("pages.contactSupport.form.submit")}
      </Button>
      {message ? (
        <p className={`preview-form__message ${isError ? "preview-form__message--error" : ""}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
