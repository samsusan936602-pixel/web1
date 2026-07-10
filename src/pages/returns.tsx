import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { ContentPage } from "@/components/ContentPage";
import { ReturnRequestForm } from "@/components/support/ReturnRequestForm";

export default function ReturnsPage() {
  return (
    <ContentPage pageKey="returns" variant="trust">
      <ReturnRequestForm />
    </ContentPage>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
