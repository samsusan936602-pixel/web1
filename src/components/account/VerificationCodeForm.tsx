import Link from "next/link";
import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { loginCustomer, registerCustomer, requestVerificationCode, verifyCode } from "@/lib/api/auth";
import type { AuthIntent } from "@/lib/contracts/auth";

export function VerificationCodeForm() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const email = typeof router.query.email === "string" ? router.query.email : "";
  const intent = (typeof router.query.intent === "string" ? router.query.intent : "login") as AuthIntent;
  const firstName = typeof router.query.firstName === "string" ? router.query.firstName : "";
  const lastName = typeof router.query.lastName === "string" ? router.query.lastName : "";
  const acceptsMarketing = router.query.acceptsMarketing === "true";
  const initialResend = Number(typeof router.query.resend === "string" ? router.query.resend : 30);
  const [code, setCode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendAvailableInSeconds, setResendAvailableInSeconds] = useState(Number.isFinite(initialResend) ? initialResend : 30);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (resendAvailableInSeconds <= 0) return;
    const timer = window.setTimeout(() => setResendAvailableInSeconds((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [resendAvailableInSeconds]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");
    setExpired(false);
    setIsSubmitting(true);

    const verifyResult = await verifyCode({ email, code, intent });

    if (!verifyResult.ok) {
      setIsSubmitting(false);
      setFieldErrors(verifyResult.error.fieldErrors ?? {});
      setMessage(verifyResult.error.message);
      setExpired(verifyResult.error.code === "expired");
      return;
    }

    const sessionResult =
      intent === "register"
        ? await registerCustomer({ email, firstName, lastName, acceptsMarketing, verificationToken: code })
        : await loginCustomer({ email, verificationToken: code });

    setIsSubmitting(false);

    if (!sessionResult.ok) {
      setFieldErrors(sessionResult.error.fieldErrors ?? {});
      setMessage(sessionResult.error.message);
      return;
    }

    await router.push("/account/dashboard", "/en/account/dashboard", { locale: false });
  };

  const handleResend = async () => {
    setMessage("");
    const result = await requestVerificationCode({ email, intent });

    if (!result.ok) {
      setMessage(result.error.message);
      return;
    }

    setExpired(false);
    setResendAvailableInSeconds(result.data.resendAvailableInSeconds);
    setMessage(t("account.auth.codeResent"));
  };

  return (
    <form className="account-flow-form" onSubmit={handleSubmit} noValidate>
      <p className="preview-form__notice">{t("account.auth.codeSent", { email })}</p>
      <div className="preview-form__field">
        <label htmlFor="verification-code">{t("account.auth.code")}</label>
        <input id="verification-code" name="code" type="text" inputMode="numeric" maxLength={6} value={code} aria-invalid={Boolean(fieldErrors.code) || expired} onChange={(event) => setCode(event.target.value)} />
        {fieldErrors.code ? <p className="preview-form__error">{fieldErrors.code}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("account.auth.verifying") : t("account.auth.verify")}
      </Button>
      <div className="account-flow-form__inline">
        <button className="text-button" type="button" disabled={resendAvailableInSeconds > 0} onClick={handleResend}>
          {resendAvailableInSeconds > 0 ? t("account.auth.resendCountdown", { count: resendAvailableInSeconds }) : t("account.auth.resend")}
        </button>
        <Link className="text-button" href={intent === "register" ? "/account/register" : "/account/login"}>
          {t("account.auth.changeEmail")}
        </Link>
      </div>
      {message ? <p className={`preview-form__message ${expired ? "preview-form__message--error" : ""}`} role="status">{message}</p> : null}
    </form>
  );
}
