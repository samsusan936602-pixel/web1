import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { PurchaseDisclosure } from "@/components/PurchaseDisclosure";
import { useCart } from "@/context/CartContext";
import { formatMoney, getFeaturedProducts, tText } from "@/lib/catalog";

export function CartPageView() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const { quote, updateQuantity, removeItem } = useCart();
  const suggestedProduct = getFeaturedProducts()[0];

  return (
    <main className="cart-page">
      <section className="cart-page__hero">
        <span className="section-label">{t("checkout.cart.label")}</span>
        <h1>{t("checkout.cart.title")}</h1>
        <p>{t("checkout.cart.intro")}</p>
      </section>
      {quote.lines.length === 0 ? (
        <section className="cart-page__empty">
          <p className="muted">{t("commerce.emptyCart")}</p>
          <Button href="/collections/entryway-objects">{t("commerce.continueShopping")}</Button>
          {suggestedProduct ? (
            <Link className="cart-suggestion" href={`/products/${suggestedProduct.slug}`}>
              <span>{t("commerce.emptySuggestion")}</span>
              <strong>{tText(suggestedProduct.name, locale)}</strong>
              <small>{tText(suggestedProduct.summary, locale)}</small>
            </Link>
          ) : null}
        </section>
      ) : (
        <section className="cart-page__grid">
          <div className="cart-page__lines">
            {quote.lines.map((line) => (
              <article className="cart-page-line" key={`${line.product.id}-${line.variantId ?? line.sku ?? "default"}`}>
                <div className="cart-page-line__image">
                  <Image src={line.image ?? line.product.image} alt={tText(line.product.name, locale)} fill sizes="140px" />
                </div>
                <div>
                  <h2>{tText(line.product.name, locale)}</h2>
                  <p>{tText(line.product.summary, locale)}</p>
                  <strong>{formatMoney(line.unitPrice, locale)}</strong>
                  {line.sku ? <p>SKU {line.sku}</p> : null}
                  {line.selectedOptions ? <p>{Object.entries(line.selectedOptions).map(([name, value]) => `${name}: ${value}`).join(" · ")}</p> : null}
                </div>
                <div className="cart-page-line__controls">
                  <div className="quantity-control">
                    <button type="button" onClick={() => updateQuantity(line.product.id, line.quantity - 1)} aria-label={t("accessibility.decreaseQuantity")}><Minus size={14} /></button>
                    <span>{line.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(line.product.id, line.quantity + 1)} aria-label={t("accessibility.increaseQuantity")}><Plus size={14} /></button>
                  </div>
                  <button className="text-button" type="button" onClick={() => removeItem(line.product.id)}>{t("commerce.remove")}</button>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-page__summary">
            <h2>{t("checkout.summary.title")}</h2>
            <div><span>{t("commerce.subtotal")}</span><strong>{formatMoney(quote.subtotal, locale)}</strong></div>
            <div><span>{t("commerce.shipping")}</span><strong>{formatMoney(quote.shipping, locale)}</strong></div>
            <div className="cart-page__total"><span>{t("commerce.total")}</span><strong>{formatMoney(quote.total, locale)}</strong></div>
            <Button href="/checkout">{t("checkout.cart.checkout")}</Button>
            <Button href="/collections/entryway-objects" variant="secondary">{t("commerce.continueShopping")}</Button>
            <PurchaseDisclosure compact />
          </aside>
        </section>
      )}
    </main>
  );
}
