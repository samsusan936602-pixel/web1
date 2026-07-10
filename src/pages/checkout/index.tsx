import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { ContactStep } from "@/components/checkout/ContactStep";
import { Layout } from "@/components/Layout";

export default function CheckoutPage() {
  return (
    <Layout title="Checkout | ADVANINCH ONE" description="Start checkout with contact details and a backend-ready order draft.">
      <CheckoutShell activeStep="contact">
        <ContactStep />
      </CheckoutShell>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
