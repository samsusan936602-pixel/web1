import { FormEvent, useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "./Button";

type AccountFormErrors = {
  email?: string;
  password?: string;
};

export function AccountForm() {
  const { t } = useTranslation("common");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<AccountFormErrors>({});
  const [notice, setNotice] = useState("");

  const showPreviewNotice = () => {
    setErrors({});
    setNotice(t("account.previewNotice"));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: AccountFormErrors = {};
    if (!email.trim()) {
      nextErrors.email = t("account.emailRequired");
    }
    if (!password.trim()) {
      nextErrors.password = t("account.passwordRequired");
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    // Future backend should replace this mock submit handler with authentication/session logic.
    showPreviewNotice();
  };

  return (
    <form className="account-form" onSubmit={handleSubmit} noValidate>
      <div className="account-form__field">
        <label htmlFor="account-email">{t("account.email")}</label>
        <input
          id="account-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "account-email-error" : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email ? (
          <p className="account-form__error" id="account-email-error">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="account-form__field">
        <label htmlFor="account-password">{t("account.password")}</label>
        <input
          id="account-password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "account-password-error" : undefined}
          onChange={(event) => setPassword(event.target.value)}
        />
        {errors.password ? (
          <p className="account-form__error" id="account-password-error">
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className="account-form__actions">
        <Button type="submit">{t("account.signIn")}</Button>
        <Button type="button" variant="secondary" onClick={showPreviewNotice}>
          {t("account.createAccount")}
        </Button>
      </div>

      <button className="text-button account-form__link" type="button" onClick={showPreviewNotice}>
        {t("account.forgotPassword")}
      </button>

      {notice ? (
        <p className="account-form__notice" role="status">
          {notice}
        </p>
      ) : null}
    </form>
  );
}
