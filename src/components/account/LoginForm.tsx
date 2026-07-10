import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { requestVerificationCode } from "@/lib/api/auth";

export function LoginForm() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");
    setIsSubmitting(true);

    const result = await requestVerificationCode({ email, intent: "login" });
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    const params = new URLSearchParams({
      email: result.data.email,
      intent: "login",
      resend: String(result.data.resendAvailableInSeconds)
    });
    await router.push(`/account/verify?${params.toString()}`, `/en/account/verify?${params.toString()}`, { locale: false });
  };

  return (
    <form className="account-flow-form" onSubmit={handleSubmit} noValidate>
      <div className="preview-form__field">
        <label htmlFor="login-email">{t("account.auth.email")}</label>
        <input id="login-email" name="email" type="email" autoComplete="email" value={email} aria-invalid={Boolean(fieldErrors.email)} onChange={(event) => setEmail(event.target.value)} />
        {fieldErrors.email ? <p className="preview-form__error">{fieldErrors.email}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("account.auth.sendingCode") : t("account.auth.sendCode")}
      </Button>
      {message ? <p className="preview-form__message preview-form__message--error">{message}</p> : null}
    </form>
  );
}
