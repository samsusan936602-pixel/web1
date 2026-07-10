import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Layout } from "@/components/Layout";
import type { PlaceOrderResponse } from "@/lib/contracts/checkout";
import { formatMoney } from "@/lib/catalog";
import { useTranslation } from "next-i18next/pages";

export default function OrderConfirmationPage() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const orderId = String(router.query.orderId ?? "");
  const [order, setOrder] = useState<PlaceOrderResponse | undefined>();

  useEffect(() => {
    const storedOrder = JSON.parse(sessionStorage.getItem("checkoutLastOrder") ?? "null") as PlaceOrderResponse | null;
    setOrder(storedOrder ?? undefined);
  }, []);

  return (
    <Layout title="Order confirmation | ADVANINCH ONE" description="Order confirmation and next steps.">
      <main className="confirmation-page">
        <section className="confirmation-page__hero">
          <span className="section-label">{t("checkout.confirmation.label")}</span>
          <h1>{t("checkout.confirmation.title")}</h1>
          <p>{t("checkout.confirmation.intro", { orderId })}</p>
        </section>
        <section className="confirmation-panel">
          <div>
            <span>{t("checkout.confirmation.orderNumber")}</span>
            <strong>{order?.confirmationNumber ?? orderId}</strong>
          </div>
          <div>
            <span>{t("checkout.confirmation.email")}</span>
            <strong>{order?.email ?? t("checkout.confirmation.emailFallback")}</strong>
          </div>
          {order ? (
            <div>
              <span>{t("commerce.total")}</span>
              <strong>{formatMoney(order.totals.total, router.locale)}</strong>
            </div>
          ) : null}
        </section>
        <section className="review-detail-grid confirmation-next">
          <article>
            <h2>{t("checkout.confirmation.nextPacking")}</h2>
            <p>{t("checkout.confirmation.nextPackingBody")}</p>
          </article>
          <article>
            <h2>{t("checkout.confirmation.nextTracking")}</h2>
            <p>{t("checkout.confirmation.nextTrackingBody")}</p>
            <Link className="inline-link" href="/order-tracking">{t("checkout.confirmation.track")}</Link>
          </article>
          <article>
            <h2>{t("checkout.confirmation.nextAccount")}</h2>
            <p>{t("checkout.confirmation.nextAccountBody")}</p>
            <Link className="inline-link" href="/account">{t("nav.account")}</Link>
          </article>
        </section>
        <div className="confirmation-actions">
          <Button href="/collections/entryway-objects">{t("commerce.continueShopping")}</Button>
          <Button href="/account" variant="secondary">{t("checkout.confirmation.accountPrompt")}</Button>
        </div>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [],
  fallback: "blocking"
});

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
