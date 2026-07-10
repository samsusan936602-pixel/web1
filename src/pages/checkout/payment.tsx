import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { DiscountCodeForm } from "@/components/checkout/DiscountCodeForm";
import { PaymentMethodPreview } from "@/components/checkout/PaymentMethodPreview";
import { ShippingMethodSelector } from "@/components/checkout/ShippingMethodSelector";
import { Layout } from "@/components/Layout";
import type { DiscountCodeResult, ShippingRate } from "@/lib/contracts/checkout";
import { useTranslation } from "next-i18next/pages";

export default function CheckoutPaymentPage() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [draftId, setDraftId] = useState("");
  const [rates, setRates] = useState<ShippingRate[]>([]);
  const [selectedRate, setSelectedRate] = useState<ShippingRate | undefined>();
  const [discount, setDiscount] = useState<DiscountCodeResult | undefined>();

  useEffect(() => {
    const storedDraftId = sessionStorage.getItem("checkoutDraftId") ?? "";
    const storedRates = JSON.parse(sessionStorage.getItem("checkoutShippingRates") ?? "[]") as ShippingRate[];
    const storedRate = JSON.parse(sessionStorage.getItem("checkoutShippingMethod") ?? "null") as ShippingRate | null;
    const storedDiscount = JSON.parse(sessionStorage.getItem("checkoutDiscount") ?? "null") as DiscountCodeResult | null;

    setDraftId(storedDraftId);
    setRates(storedRates);
    setSelectedRate(storedRate ?? storedRates[0]);
    setDiscount(storedDiscount ?? undefined);
  }, []);

  const handleRateSelect = (rate: ShippingRate) => {
    setSelectedRate(rate);
    sessionStorage.setItem("checkoutShippingMethod", JSON.stringify(rate));
  };

  const continueToReview = async () => {
    await router.push("/checkout/review", "/en/checkout/review", { locale: false });
  };

  return (
    <Layout title="Payment | ADVANINCH ONE" description="Review shipping, discounts, and supported payment methods.">
      <CheckoutShell activeStep="payment" discount={discount} shippingRate={selectedRate}>
        <div className="preview-form checkout-form">
          <span className="section-label">{t("checkout.payment.label")}</span>
          <h1>{t("checkout.payment.heading")}</h1>
          <p className="muted">{t("checkout.payment.body")}</p>
          {!draftId ? (
            <p className="preview-form__message preview-form__message--error">{t("checkout.missingDraft")}</p>
          ) : null}
          <ShippingMethodSelector rates={rates} selectedRateId={selectedRate?.id ?? ""} onSelect={handleRateSelect} />
          <DiscountCodeForm draftId={draftId} onApplied={setDiscount} />
          <PaymentMethodPreview />
          <Button type="button" onClick={continueToReview} disabled={!draftId || !selectedRate}>
            {t("checkout.payment.continue")}
          </Button>
        </div>
      </CheckoutShell>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
