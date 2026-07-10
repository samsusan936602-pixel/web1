import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "next-i18next/pages";
import type { Article } from "@/lib/contracts/content";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import { tText } from "@/lib/catalog";

type ArticlePageProps = {
  article: Article;
  relatedProducts: Product[];
  locale?: string;
};

export function ArticlePage({ article, relatedProducts, locale }: ArticlePageProps) {
  const { t } = useTranslation("common");

  return (
    <>
      <section className="article-page">
        <div className="article-page__hero">
          <div>
            <span className="section-label">{article.tags.join(" / ")}</span>
            <h1>{tText(article.title, locale)}</h1>
            <p>{tText(article.excerpt, locale)}</p>
          </div>
          <div className="article-page__image">
            <Image src={article.heroImage} alt="" fill priority sizes="(max-width: 900px) 100vw, 42vw" />
          </div>
        </div>
        <div className="article-page__body">
          {article.bodySections.map((section) => (
            <section key={section.heading.en}>
              <h2>{tText(section.heading, locale)}</h2>
              <p>{tText(section.body, locale)}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-heading">
          <h2>{t("pages.journal.relatedPieces")}</h2>
          <Link href="/materials">{t("pages.journal.exploreMaterials")}</Link>
        </div>
        <div className="product-grid product-grid--compact">
          {relatedProducts.map((product) => (
            <ProductCard product={product} locale={locale} key={product.id} />
          ))}
        </div>
      </section>
    </>
  );
}
