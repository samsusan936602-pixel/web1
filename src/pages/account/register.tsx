import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AuthShell } from "@/components/account/AuthShell";
import { RegisterForm } from "@/components/account/RegisterForm";

export default function RegisterPage() {
  const { t } = useTranslation("common");

  return (
    <AuthShell title={t("account.auth.registerTitle")} intro={t("account.auth.registerIntro")} aside={<p>{t("account.auth.registerAside")}</p>}>
      <RegisterForm />
    </AuthShell>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
