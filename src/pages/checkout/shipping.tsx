import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { ShippingAddressForm } from "@/components/checkout/ShippingAddressForm";
import { Layout } from "@/components/Layout";

export default function CheckoutShippingPage() {
  return (
    <Layout title="Shipping | ADVANINCH ONE" description="Add a shipping address and preview available rates.">
      <CheckoutShell activeStep="shipping">
        <ShippingAddressForm />
      </CheckoutShell>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
