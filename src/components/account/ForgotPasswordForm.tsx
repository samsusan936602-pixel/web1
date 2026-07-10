import Link from "next/link";
import { useTranslation } from "next-i18next/pages";

export function ForgotPasswordForm() {
  const { t } = useTranslation("common");

  return (
    <div className="account-flow-form">
      <p className="preview-form__notice">{t("account.auth.passwordlessNotice")}</p>
      <Link className="button button--primary" href="/account/login">
        {t("account.auth.backToLogin")}
      </Link>
    </div>
  );
}
