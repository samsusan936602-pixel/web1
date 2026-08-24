import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import type { ReactNode } from "react";
import { OrderSummary } from "./OrderSummary";
import { PurchaseDisclosure } from "@/components/PurchaseDisclosure";
import type { DiscountCodeResult, ShippingRate } from "@/lib/contracts/checkout";
import type { Money } from "@/lib/types";

type CheckoutStep = "contact" | "shipping" | "payment" | "review";

type CheckoutShellProps = {
  activeStep?: CheckoutStep;
  children: ReactNode;
  discount?: DiscountCodeResult;
  shippingRate?: ShippingRate;
  tax?: Money | null;
  total?: Money;
  showSteps?: boolean;
};

const steps: CheckoutStep[] = ["contact", "shipping", "payment", "review"];

export function CheckoutShell({ activeStep, children, discount, shippingRate, tax, total, showSteps = true }: CheckoutShellProps) {
  const { t } = useTranslation("common");

  return (
    <main className="checkout-page">
      <section className="checkout-page__main">
        {showSteps ? (
          <div className="checkout-steps" aria-label={t("checkout.steps.label")}>
            {steps.map((step) => (
              <Link
                key={step}
                className={`checkout-steps__item ${step === activeStep ? "checkout-steps__item--active" : ""}`}
                href={step === "contact" ? "/checkout" : `/checkout/${step}`}
              >
                {t(`checkout.steps.${step}`)}
              </Link>
            ))}
          </div>
        ) : null}
        <PurchaseDisclosure />
        <div className="checkout-panel">{children}</div>
      </section>
      <OrderSummary discount={discount} shippingRate={shippingRate} tax={tax} total={total} />
    </main>
  );
}
