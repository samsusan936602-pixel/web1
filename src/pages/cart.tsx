import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { CartPageView } from "@/components/cart/CartPageView";
import { Layout } from "@/components/Layout";

export default function CartPage() {
  return (
    <Layout title="Cart | ADVANINCH ONE" description="Review selected home accents before checkout.">
      <CartPageView />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
