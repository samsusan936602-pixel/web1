import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AuthShell } from "@/components/account/AuthShell";
import { VerificationCodeForm } from "@/components/account/VerificationCodeForm";

export default function VerifyPage() {
  const { t } = useTranslation("common");

  return (
    <AuthShell title={t("account.auth.verifyTitle")} intro={t("account.auth.verifyIntro")} aside={<p>{t("account.auth.verifyAside")}</p>}>
      <VerificationCodeForm />
    </AuthShell>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
