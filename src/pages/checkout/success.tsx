import type { GetStaticProps } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { useCart } from "@/context/CartContext";

type CheckoutStatus = {
  status: string;
  paymentStatus: string;
  customerEmail: string | null;
  amountTotal: number | null;
  currency: string | null;
  orderNumber: string;
};

function formatAmount(amount: number | null, currency: string | null) {
  if (amount === null || !currency) {
    return null;
  }

  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(amount / 100);
}

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [checkout, setCheckout] = useState<CheckoutStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sessionId = typeof router.query.session_id === "string" ? router.query.session_id : "";

  useEffect(() => {
    if (!sessionId) {
      return;
    }

    let active = true;
    fetch(`/api/stripe/session-status?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        const data = (await response.json()) as CheckoutStatus | { error?: string };
        if (!response.ok || !("paymentStatus" in data)) {
          throw new Error("Unable to verify this payment.");
        }
        return data;
      })
      .then((data) => {
        if (!active) {
          return;
        }
        setCheckout(data);
        if (data.paymentStatus === "paid") {
          clearCart();
        }
      })
      .catch((caught) => {
        if (active) {
          setError(caught instanceof Error ? caught.message : "Unable to verify this payment.");
        }
      });

    return () => {
      active = false;
    };
  }, [clearCart, sessionId]);

  const paid = checkout?.paymentStatus === "paid";
  const amount = checkout ? formatAmount(checkout.amountTotal, checkout.currency) : null;

  return (
    <Layout title="Order confirmation | ADVANINCH ONE" description="Your ADVANINCH ONE order confirmation.">
      <main className="checkout-success page-shell">
        {!sessionId ? (
          <section className="checkout-success__card">
            <p className="eyebrow">Checkout</p>
            <h1>We could not find your order.</h1>
            <Link href="/cart" className="button">Return to cart</Link>
          </section>
        ) : error ? (
          <section className="checkout-success__card">
            <p className="eyebrow">Checkout</p>
            <h1>Payment verification is still in progress.</h1>
            <p>{error}</p>
            <Link href="/account/orders" className="button">View orders</Link>
          </section>
        ) : !checkout ? (
          <section className="checkout-success__card">
            <p className="eyebrow">Checkout</p>
            <h1>Verifying your payment...</h1>
            <p>Please keep this page open for a moment.</p>
          </section>
        ) : paid ? (
          <section className="checkout-success__card">
            <p className="eyebrow">Order confirmed</p>
            <h1>Thank you for your order.</h1>
            <p>{amount ? `${amount} was paid successfully. ` : "Your payment was received. "}A confirmation has been sent to {checkout.customerEmail ?? "your email address"}.</p>
            <p className="checkout-success__reference">Order reference: {checkout.orderNumber}</p>
            <Link href="/shop" className="button">Continue shopping</Link>
          </section>
        ) : (
          <section className="checkout-success__card">
            <p className="eyebrow">Payment pending</p>
            <h1>Your payment is being processed.</h1>
            <p>We will email you once payment is confirmed.</p>
            <p className="checkout-success__reference">Order reference: {checkout.orderNumber}</p>
          </section>
        )}
      </main>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
