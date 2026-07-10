import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { Layout } from "@/components/Layout";
import { placeOrder, reviewCheckout } from "@/lib/api/checkout";
import type { CheckoutDraft, DiscountCodeResult, ShippingAddress, ShippingRate } from "@/lib/contracts/checkout";
import { useTranslation } from "next-i18next/pages";

export default function CheckoutReviewPage() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [draft, setDraft] = useState<CheckoutDraft | undefined>();
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | undefined>();
  const [shippingRate, setShippingRate] = useState<ShippingRate | undefined>();
  const [discount, setDiscount] = useState<DiscountCodeResult | undefined>();
  const [contactEmail, setContactEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    const loadDraft = async () => {
      const draftId = sessionStorage.getItem("checkoutDraftId") ?? "";
      const storedAddress = JSON.parse(sessionStorage.getItem("checkoutShippingAddress") ?? "null") as ShippingAddress | null;
      const storedRate = JSON.parse(sessionStorage.getItem("checkoutShippingMethod") ?? "null") as ShippingRate | null;
      const storedDiscount = JSON.parse(sessionStorage.getItem("checkoutDiscount") ?? "null") as DiscountCodeResult | null;
      const storedContactEmail = sessionStorage.getItem("checkoutContactEmail") ?? "";

      setShippingAddress(storedAddress ?? undefined);
      setShippingRate(storedRate ?? undefined);
      setDiscount(storedDiscount ?? undefined);
      setContactEmail(storedContactEmail);

      if (!draftId) {
        setMessage(t("checkout.missingDraft"));
        return;
      }

      const result = await reviewCheckout(draftId);
      if (!result.ok) {
        setMessage(result.error.message);
        return;
      }

      setDraft(result.data);
    };

    void loadDraft();
  }, [t]);

  const handlePlaceOrder = async () => {
    const draftId = sessionStorage.getItem("checkoutDraftId") ?? "";
    setIsPlacingOrder(true);
    const result = await placeOrder(draftId);
    setIsPlacingOrder(false);

    if (!result.ok) {
      setMessage(result.error.message);
      return;
    }

    sessionStorage.setItem("checkoutLastOrder", JSON.stringify(result.data));
    await router.push(`/order-confirmation/${result.data.orderId}`, `/en/order-confirmation/${result.data.orderId}`, { locale: false });
  };

  return (
    <Layout title="Review order | ADVANINCH ONE" description="Review final checkout details before placing the order.">
      <CheckoutShell activeStep="review" discount={discount ?? draft?.discount} shippingRate={shippingRate ?? draft?.shippingMethod} tax={draft?.tax} total={draft?.total}>
        <section className="preview-form checkout-form">
          <span className="section-label">{t("checkout.review.label")}</span>
          <h1>{t("checkout.review.title")}</h1>
          <p className="muted">{t("checkout.review.intro")}</p>
          {message ? <p className="preview-form__message preview-form__message--error">{message}</p> : null}
          <div className="review-detail-grid">
            <article>
              <h2>{t("checkout.review.contact")}</h2>
              <p>{(draft?.contactEmail ?? contactEmail) || t("checkout.review.pending")}</p>
            </article>
            <article>
              <h2>{t("checkout.review.shipTo")}</h2>
              <p>{shippingAddress ? `${shippingAddress.firstName} ${shippingAddress.lastName}, ${shippingAddress.address1}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.postalCode}` : t("checkout.review.pending")}</p>
            </article>
            <article>
              <h2>{t("checkout.review.shippingMethod")}</h2>
              <p>{shippingRate?.label ?? draft?.shippingMethod?.label ?? t("checkout.review.pending")}</p>
            </article>
            <article>
              <h2>{t("checkout.review.payment")}</h2>
              <p>{t("checkout.review.paymentPreview")}</p>
            </article>
          </div>
          <Button type="button" onClick={handlePlaceOrder} disabled={!draft || isPlacingOrder}>
            {isPlacingOrder ? t("checkout.review.placing") : t("checkout.review.placeOrder")}
          </Button>
        </section>
      </CheckoutShell>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
