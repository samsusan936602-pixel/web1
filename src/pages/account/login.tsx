import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AuthShell } from "@/components/account/AuthShell";
import { LoginForm } from "@/components/account/LoginForm";

export default function LoginPage() {
  const { t } = useTranslation("common");

  return (
    <AuthShell title={t("account.auth.loginTitle")} intro={t("account.auth.loginIntro")} aside={<p>{t("account.auth.loginAside")}</p>}>
      <LoginForm />
    </AuthShell>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
