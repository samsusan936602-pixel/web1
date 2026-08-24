import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { useCart } from "@/context/CartContext";
import { formatMoney, tText } from "@/lib/catalog";
import type { DiscountCodeResult, ShippingRate } from "@/lib/contracts/checkout";
import type { Money } from "@/lib/types";

type OrderSummaryProps = {
  discount?: DiscountCodeResult;
  shippingRate?: ShippingRate;
  tax?: Money | null;
  total?: Money;
};

function money(amount: number): Money {
  return { amount: Number(amount.toFixed(2)), currency: "USD" };
}

export function OrderSummary({ discount, shippingRate, tax, total }: OrderSummaryProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const { quote } = useCart();
  const discountAmount = discount?.accepted ? discount.amount?.amount ?? 0 : 0;
  const shipping = shippingRate?.price ?? quote.shipping;
  const computedTax = tax === undefined ? money(Math.max(0, quote.subtotal.amount - discountAmount) * 0.0825) : tax;
  const computedTotal = total ?? money(Math.max(0, quote.subtotal.amount - discountAmount) + shipping.amount + (computedTax?.amount ?? 0));

  return (
    <aside className="checkout-summary" aria-label={t("checkout.summary.title")}>
      <h2>{t("checkout.summary.title")}</h2>
      <div className="checkout-summary__lines">
        {quote.lines.length === 0 ? (
          <p className="muted">{t("checkout.emptyCart")}</p>
        ) : (
          quote.lines.map((line) => (
            <div className="checkout-summary__line" key={line.product.id}>
              <div className="checkout-summary__image">
                <Image src={line.product.image} alt={tText(line.product.name, locale)} fill sizes="64px" />
              </div>
              <div>
                <strong>{tText(line.product.name, locale)}</strong>
                <span>{t("checkout.summary.quantity", { count: line.quantity })}</span>
              </div>
              <b>{formatMoney(line.lineTotal, locale)}</b>
            </div>
          ))
        )}
      </div>
      <div className="checkout-summary__totals">
        <div><span>{t("commerce.subtotal")}</span><strong>{formatMoney(quote.subtotal, locale)}</strong></div>
        {discount?.accepted ? (
          <div><span>{t("checkout.summary.discount", { code: discount.code })}</span><strong>-{formatMoney(discount.amount ?? money(0), locale)}</strong></div>
        ) : null}
        <div><span>{t("commerce.shipping")}</span><strong>{formatMoney(shipping, locale)}</strong></div>
        <div>
          <span>{t("checkout.summary.tax")}</span>
          <strong>{computedTax ? formatMoney(computedTax, locale) : "Calculated at checkout"}</strong>
        </div>
        <div className="checkout-summary__total"><span>{t("commerce.total")}</span><strong>{formatMoney(computedTotal, locale)}</strong></div>
      </div>
    </aside>
  );
}
