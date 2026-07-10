import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { useEffect, useRef, useState } from "react";
import { createCartRecovery } from "@/lib/api/cart-recovery";
import { formatMoney, getFeaturedProducts, tText } from "@/lib/catalog";
import { useCart } from "@/context/CartContext";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

export function CartDrawer({ locale }: { locale?: string }) {
  const { t } = useTranslation("common");
  const { closeCart, isOpen, quote, updateQuantity, removeItem } = useCart();
  const [recoveryMessage, setRecoveryMessage] = useState("");
  const [isSavingRecovery, setIsSavingRecovery] = useState(false);
  const drawerRef = useRef<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const suggestedProduct = getFeaturedProducts()[0];
  const freeShippingRemaining = Math.max(0, 120 - quote.subtotal.amount);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      const activeElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;

      if (activeElement && !drawerRef.current?.contains(activeElement)) {
        returnFocusRef.current = activeElement;
      }

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          closeCart();
        }
      };

      wasOpenRef.current = true;
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }

    if (wasOpenRef.current) {
      returnFocusRef.current?.focus();
      wasOpenRef.current = false;
    }
  }, [closeCart, isOpen]);

  const handleSaveBag = async () => {
    setIsSavingRecovery(true);
    setRecoveryMessage("");
    const result = await createCartRecovery(quote.lines.map((line) => ({ productId: line.product.id, quantity: line.quantity })));
    setIsSavingRecovery(false);

    if (!result.ok) {
      setRecoveryMessage(result.error.message);
      return;
    }

    setRecoveryMessage(t("commerce.cartRecoverySaved", { token: result.data.token }));
  };

  return (
    <div className={`cart-shell ${isOpen ? "cart-shell--open overlay--visible" : "cart-shell--closing"}`} aria-hidden={!isOpen}>
      <button className="cart-shell__scrim" type="button" onClick={closeCart} aria-label={t("accessibility.closeCart")} />
      <aside ref={drawerRef} className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`} aria-label={t("nav.bag")} aria-modal={isOpen} role="dialog">
        <header className="cart-drawer__header">
          <h2>{t("nav.bag")}</h2>
          <button className="icon-button" type="button" onClick={closeCart} aria-label={t("accessibility.closeCart")}>
            <X size={18} />
          </button>
        </header>
        <div className="cart-drawer__body">
          {quote.lines.length === 0 ? (
            <div className="cart-empty-state">
              <p className="muted">{t("commerce.emptyCart")}</p>
              <Link className="button button--primary" href="/collections/entryway-objects" onClick={closeCart}>
                {t("commerce.continueShopping")}
              </Link>
              {suggestedProduct ? (
                <Link className="cart-suggestion" href={`/products/${suggestedProduct.slug}`} onClick={closeCart}>
                  <span>{t("commerce.emptySuggestion")}</span>
                  <strong>{tText(suggestedProduct.name, locale)}</strong>
                  <small>{tText(suggestedProduct.summary, locale)}</small>
                </Link>
              ) : null}
            </div>
          ) : (
            quote.lines.map((line) => (
              <div className="cart-line" key={`${line.product.id}-${line.variantId ?? line.sku ?? "default"}`}>
                <div className="cart-line__image">
                  <Image src={line.image ?? line.product.image} alt={tText(line.product.name, locale)} fill sizes="92px" />
                </div>
                <div className="cart-line__content">
                  <strong>{tText(line.product.name, locale)}</strong>
                  <span>{formatMoney(line.unitPrice, locale)}</span>
                  {line.sku ? <small>SKU {line.sku}</small> : null}
                  {line.selectedOptions ? <small>{Object.entries(line.selectedOptions).map(([name, value]) => `${name}: ${value}`).join(" · ")}</small> : null}
                  <div className="quantity-control">
                    <button type="button" onClick={() => updateQuantity(line.product.id, line.quantity - 1)} aria-label={t("accessibility.decreaseQuantity")}>
                      <Minus size={14} />
                    </button>
                    <span>{line.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(line.product.id, line.quantity + 1)} aria-label={t("accessibility.increaseQuantity")}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <button className="text-button" type="button" onClick={() => removeItem(line.product.id)}>
                    {t("commerce.remove")}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <footer className="cart-drawer__footer">
          <p className="cart-progress">
            {freeShippingRemaining > 0
              ? `${formatMoney({ amount: freeShippingRemaining, currency: "USD" }, locale)} ${t("commerce.freeShippingAway")}`
              : t("commerce.freeShippingUnlocked")}
          </p>
          <div><span>{t("commerce.subtotal")}</span><strong>{formatMoney(quote.subtotal, locale)}</strong></div>
          <div><span>{t("commerce.shipping")}</span><strong>{formatMoney(quote.shipping, locale)}</strong></div>
          <div className="cart-drawer__total"><span>{t("commerce.total")}</span><strong>{formatMoney(quote.total, locale)}</strong></div>
          {/* Future backend should keep this handoff aligned with the checkout/review endpoint. */}
          <Link className="button button--primary" href="/cart" onClick={closeCart}>{t("commerce.checkout")}</Link>
          {quote.lines.length > 0 ? (
            <button className="button button--secondary" type="button" disabled={isSavingRecovery} onClick={handleSaveBag}>
              {isSavingRecovery ? t("commerce.cartRecoverySaving") : t("commerce.cartRecovery")}
            </button>
          ) : null}
          {recoveryMessage ? <p className="cart-notice" role="status">{recoveryMessage}</p> : null}
          <p className="cart-notice">{t("commerce.cartNotice")}</p>
        </footer>
      </aside>
    </div>
  );
}
