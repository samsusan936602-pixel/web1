import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { requestVerificationCode } from "@/lib/api/auth";

export function RegisterForm() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [acceptsMarketing, setAcceptsMarketing] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!firstName.trim()) nextErrors.firstName = t("account.auth.firstNameRequired");
    if (!lastName.trim()) nextErrors.lastName = t("account.auth.lastNameRequired");

    setFieldErrors(nextErrors);
    setMessage("");

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    const result = await requestVerificationCode({ email, intent: "register" });
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    const params = new URLSearchParams({
      email: result.data.email,
      intent: "register",
      firstName,
      lastName,
      acceptsMarketing: acceptsMarketing ? "true" : "false",
      resend: String(result.data.resendAvailableInSeconds)
    });
    await router.push(`/account/verify?${params.toString()}`, `/en/account/verify?${params.toString()}`, { locale: false });
  };

  return (
    <form className="account-flow-form" onSubmit={handleSubmit} noValidate>
      <div className="preview-form__field">
        <label htmlFor="register-email">{t("account.auth.email")}</label>
        <input id="register-email" name="email" type="email" autoComplete="email" value={email} aria-invalid={Boolean(fieldErrors.email)} onChange={(event) => setEmail(event.target.value)} />
        {fieldErrors.email ? <p className="preview-form__error">{fieldErrors.email}</p> : null}
      </div>
      <div className="account-flow-form__grid">
        <div className="preview-form__field">
          <label htmlFor="register-first-name">{t("account.auth.firstName")}</label>
          <input id="register-first-name" name="firstName" type="text" autoComplete="given-name" value={firstName} aria-invalid={Boolean(fieldErrors.firstName)} onChange={(event) => setFirstName(event.target.value)} />
          {fieldErrors.firstName ? <p className="preview-form__error">{fieldErrors.firstName}</p> : null}
        </div>
        <div className="preview-form__field">
          <label htmlFor="register-last-name">{t("account.auth.lastName")}</label>
          <input id="register-last-name" name="lastName" type="text" autoComplete="family-name" value={lastName} aria-invalid={Boolean(fieldErrors.lastName)} onChange={(event) => setLastName(event.target.value)} />
          {fieldErrors.lastName ? <p className="preview-form__error">{fieldErrors.lastName}</p> : null}
        </div>
      </div>
      <label className="account-checkbox">
        <input name="acceptsMarketing" type="checkbox" checked={acceptsMarketing} onChange={(event) => setAcceptsMarketing(event.target.checked)} />
        <span>{t("account.auth.acceptsMarketing")}</span>
      </label>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("account.auth.sendingCode") : t("account.auth.createWithCode")}
      </Button>
      {message ? <p className="preview-form__message preview-form__message--error">{message}</p> : null}
    </form>
  );
}
