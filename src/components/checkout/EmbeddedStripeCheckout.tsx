import { useEffect, useRef, useState } from "react";
import { loadStripe, type StripeEmbeddedCheckout } from "@stripe/stripe-js";
import { useCart } from "@/context/CartContext";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

export function EmbeddedStripeCheckout() {
  const { items } = useCart();
  const mountRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let checkout: StripeEmbeddedCheckout | undefined;
    let cancelled = false;

    async function mountCheckout() {
      if (items.length === 0) {
        setIsLoading(false);
        return;
      }

      if (!stripePromise) {
        setError("Secure checkout is not configured yet. Please contact support.");
        setIsLoading(false);
        return;
      }

      try {
        const stripe = await stripePromise;
        if (!stripe || !mountRef.current || cancelled) {
          return;
        }

        checkout = await stripe.createEmbeddedCheckoutPage({
          fetchClientSecret: async () => {
            const response = await fetch("/api/stripe/create-embedded-session", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ items })
            });
            const data = (await response.json()) as { clientSecret?: string; error?: string };
            if (!response.ok || !data.clientSecret) {
              throw new Error(data.error || "Unable to start secure checkout.");
            }
            return data.clientSecret;
          }
        });

        if (cancelled || !mountRef.current) {
          checkout.destroy();
          return;
        }

        checkout.mount(mountRef.current);
        setIsLoading(false);
      } catch (caught) {
        if (!cancelled) {
          setError(caught instanceof Error ? caught.message : "Unable to start secure checkout.");
          setIsLoading(false);
        }
      }
    }

    void mountCheckout();
    return () => {
      cancelled = true;
      checkout?.destroy();
    };
  }, [items]);

  if (items.length === 0) {
    return <p className="checkout-stripe__empty">Your cart is empty</p>;
  }

  return (
    <div className="checkout-stripe">
      <div className="checkout-stripe__intro">
        <p className="eyebrow">Secure checkout</p>
        <h1>Complete your order</h1>
        <p>Enter your email, United States delivery address, and payment details securely with Stripe.</p>
      </div>
      {isLoading ? <p className="checkout-stripe__loading">Loading secure checkout...</p> : null}
      {error ? <p className="checkout-stripe__error" role="alert">{error}</p> : null}
      <div className="checkout-stripe__mount" ref={mountRef} aria-busy={isLoading} />
    </div>
  );
}
