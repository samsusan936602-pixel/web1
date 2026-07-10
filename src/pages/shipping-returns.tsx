import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { ContentPage } from "@/components/ContentPage";

export default function ShippingReturnsPage() {
  return <ContentPage pageKey="shippingReturns" />;
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
