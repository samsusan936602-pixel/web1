import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AuthShell } from "@/components/account/AuthShell";
import { ForgotPasswordForm } from "@/components/account/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  const { t } = useTranslation("common");

  return (
    <AuthShell title={t("account.auth.forgotTitle")} intro={t("account.auth.forgotIntro")} aside={<p>{t("account.auth.forgotAside")}</p>}>
      <ForgotPasswordForm />
    </AuthShell>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
