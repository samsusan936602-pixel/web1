import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, tText } from "@/lib/catalog";
import type { LookbookEntry } from "@/lib/contracts/content";
import type { Product } from "@/lib/types";

type LookbookGridProps = {
  entries: LookbookEntry[];
  locale?: string;
};

export function LookbookGrid({ entries, locale }: LookbookGridProps) {
  return (
    <div className="lookbook-grid">
      {entries.map((entry, index) => {
        const linkedProducts = entry.linkedProductSlugs
          .map((slug) => getProductBySlug(slug))
          .filter((product): product is Product => Boolean(product));

        return (
          <article className="lookbook-entry" key={entry.title.en}>
            <div className="lookbook-entry__image">
              <Image
                src={entry.image}
                alt={tText(entry.imageAlt, locale)}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 42vw"
                style={{ objectPosition: entry.imagePosition ?? "center" }}
              />
              <span>{tText(entry.principle, locale)}</span>
            </div>
            <div className="lookbook-entry__body">
              <span className="section-label">{tText(entry.room, locale)}</span>
              <h2>{tText(entry.title, locale)}</h2>
              <p>{tText(entry.stylingNote, locale)}</p>
              <ol className="lookbook-entry__steps">
                {entry.steps.map((step) => (
                  <li key={step.en}>{tText(step, locale)}</li>
                ))}
              </ol>
              <div className="lookbook-entry__links">
                {linkedProducts.map((product) => (
                  <Link href={`/products/${product.slug}`} key={product.slug}>
                    {tText(product.name, locale)}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
