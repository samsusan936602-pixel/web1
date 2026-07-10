import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useTranslation } from "next-i18next/pages";
import { ContentPage } from "@/components/ContentPage";
import { SupportRequestForm } from "@/components/support/SupportRequestForm";

export default function ContactSupportPage() {
  const { t } = useTranslation("common");
  const supportEmail = t("pages.contactSupport.email.address");

  return (
    <ContentPage pageKey="contactSupport" variant="trust">
      <div className="contact-email-card">
        <span>{t("pages.contactSupport.email.label")}</span>
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        <p>{t("pages.contactSupport.email.note")}</p>
      </div>
      <SupportRequestForm />
    </ContentPage>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
