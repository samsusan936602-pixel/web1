import { Heart } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { getWishlist, updateWishlist } from "@/lib/api/customer";
import { getProducts } from "@/lib/catalog";
import type { WishlistItem } from "@/lib/contracts/customer";

type WishlistGridProps = {
  initialWishlist: WishlistItem[];
};

export function WishlistGrid({ initialWishlist }: WishlistGridProps) {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const products = useMemo(() => getProducts().filter((product) => wishlist.some((item) => item.productId === product.id)), [wishlist]);

  useEffect(() => {
    getWishlist().then((result) => {
      if (result.ok) setWishlist(result.data);
    });
  }, []);

  const removeItem = async (productId: string) => {
    const nextWishlist = wishlist.filter((item) => item.productId !== productId);
    setWishlist(nextWishlist);
    await updateWishlist(nextWishlist);
  };

  if (products.length === 0) {
    return <p className="preview-form__message">Your wishlist is empty. Save favorite products from product cards or product detail pages.</p>;
  }

  return (
    <div className="product-grid product-grid--compact">
      {products.map((product) => (
        <div className="wishlist-card" key={product.id}>
          <ProductCard product={product} locale="en" />
          <button className="icon-button wishlist-card__remove" type="button" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name.en}`}>
            <Heart size={18} fill="currentColor" />
          </button>
        </div>
      ))}
    </div>
  );
}
