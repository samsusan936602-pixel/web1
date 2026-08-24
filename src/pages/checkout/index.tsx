import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { EmbeddedStripeCheckout } from "@/components/checkout/EmbeddedStripeCheckout";
import { Layout } from "@/components/Layout";

export default function CheckoutPage() {
  return (
    <Layout title="Secure Checkout | ADVANINCH ONE" description="Secure payment with Stripe.">
      <CheckoutShell showSteps={false} tax={null}>
        <EmbeddedStripeCheckout />
      </CheckoutShell>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
