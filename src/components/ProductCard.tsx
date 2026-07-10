import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { formatMoney, tText } from "@/lib/catalog";
import { useCart } from "@/context/CartContext";
import { updateWishlist } from "@/lib/api/customer";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  locale?: string;
  priority?: boolean;
  variant?: "grid" | "rail";
};

export function ProductCard({ product, locale, priority = false, variant = "grid" }: ProductCardProps) {
  const { t } = useTranslation("common");
  const { addItem } = useCart();
  const [wasAdded, setWasAdded] = useState(false);
  const addedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardClassName = variant === "rail" ? "product-card product-card--rail" : "product-card";
  const defaultVariant = product.variants?.[0];

  useEffect(() => {
    return () => {
      if (addedTimeoutRef.current) {
        clearTimeout(addedTimeoutRef.current);
      }
    };
  }, []);

  const handleAddToBag = () => {
    addItem({
      productId: product.id,
      variantId: defaultVariant?.id ?? defaultVariant?.sku,
      sku: defaultVariant?.sku ?? product.sku,
      selectedOptions: defaultVariant?.optionValues,
      unitPrice: defaultVariant ? { amount: defaultVariant.price, currency: defaultVariant.currency } : product.price,
      image: defaultVariant?.image ?? product.image
    });
    setWasAdded(true);

    if (addedTimeoutRef.current) {
      clearTimeout(addedTimeoutRef.current);
    }

    addedTimeoutRef.current = setTimeout(() => setWasAdded(false), 1300);
  };

  return (
    <Reveal as="article" className={cardClassName}>
      <Link className="product-card__image" href={`/products/${product.slug}`} aria-label={tText(product.name, locale)}>
        <Image src={product.image} alt={tText(product.name, locale)} fill priority={priority} sizes={variant === "rail" ? "(max-width: 768px) 72vw, 260px" : "(max-width: 768px) 100vw, 33vw"} />
        {product.isFeatured ? <span className="product-card__badge">{t("commerce.editorsPick")}</span> : null}
      </Link>
      <div className="product-card__body">
        <div className="product-card__content">
          <Link className="product-card__title" href={`/products/${product.slug}`}>
            {tText(product.name, locale)}
          </Link>
          <p className="product-card__summary">{tText(product.summary, locale)}</p>
        </div>
        <div className="product-card__footer">
          <span>{formatMoney(product.price, locale)}</span>
          <div className="product-card__actions">
            <button
              className="icon-button"
              type="button"
              onClick={() => updateWishlist([{ productId: product.id, variantId: product.variants?.[0]?.id ?? product.variants?.[0]?.sku, addedAt: new Date().toISOString() }])}
              aria-label={`Add ${tText(product.name, locale)} to wishlist`}
            >
              <Heart size={18} strokeWidth={1.8} />
            </button>
            <button
              className={`icon-button product-card__add-button ${wasAdded ? "product-card__add-button--added" : ""}`}
              type="button"
              onClick={handleAddToBag}
              aria-label={t("commerce.addToCart")}
            >
              <ShoppingBag size={18} strokeWidth={1.8} />
              <span className="product-card__added">{wasAdded ? "Added" : ""}</span>
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
