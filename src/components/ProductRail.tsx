import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import type { Product } from "@/lib/types";

type ProductRailProps = {
  title: string;
  body: string;
  products: Product[];
  ctaHref: string;
  ctaLabel: string;
  locale?: string;
};

export function ProductRail({ title, body, products, ctaHref, ctaLabel, locale }: ProductRailProps) {
  const railItems = products.length > 0 ? products : [];

  return (
    <section className="section-wrap product-rail-section">
      <Reveal className="section-heading section-heading--with-copy">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <Link href={ctaHref}>{ctaLabel} <ArrowRight size={17} /></Link>
      </Reveal>
      <div className="product-rail product-rail__viewport" aria-label={title}>
        <div className="product-rail__track">
          {railItems.map((product) => (
            <ProductCard product={product} locale={locale} variant="rail" priority={false} key={product.id} />
          ))}
          <div className="product-rail__duplicate" aria-hidden="true">
            {railItems.map((product) => (
              <ProductCard product={product} locale={locale} variant="rail" priority={false} key={`${product.id}-duplicate`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
