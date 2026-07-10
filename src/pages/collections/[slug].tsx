import type { GetStaticPaths, GetStaticProps } from "next";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getCategories, getCategoryBySlug, getProductsByCategory, tText } from "@/lib/catalog";
import type { Category, Product } from "@/lib/types";

type CollectionPageProps = {
  category: Category;
  products: Product[];
};

type SortMode = "featured" | "price-asc" | "price-desc";

const sortOptions: { labelKey: string; value: SortMode }[] = [
  { labelKey: "collection.sort.featured", value: "featured" },
  { labelKey: "collection.sort.priceAsc", value: "price-asc" },
  { labelKey: "collection.sort.priceDesc", value: "price-desc" }
];

export default function CollectionPage({ category, products }: CollectionPageProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const featuredProduct = products.find((product) => product.isFeatured) ?? products[0];
  const materialNotes = t(`collection.depth.${category.slug}.materialBody`);
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      if (sortMode === "price-asc") {
        return a.price.amount - b.price.amount;
      }

      if (sortMode === "price-desc") {
        return b.price.amount - a.price.amount;
      }

      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [products, sortMode]);

  return (
    <Layout title={`${tText(category.name, locale)} | ${t("brand")}`} description={tText(category.description, locale)}>
      <section className="page-hero page-hero--collection">
        <span className="section-label">{t("sections.categories")}</span>
        <h1>{tText(category.name, locale)}</h1>
        <p>{tText(category.description, locale)}</p>
      </section>

      {featuredProduct ? (
        <section className="section-wrap collection-feature-section">
          <Reveal className="collection-feature-strip">
            <div className="collection-feature-strip__copy">
              <span className="section-label">{t("collection.featuredTitle")}</span>
              <h2>{tText(featuredProduct.name, locale)}</h2>
              <p>{t("collection.featuredBody")}</p>
            </div>
            <div className="collection-feature-strip__product">
              <ProductCard product={featuredProduct} locale={locale} priority />
            </div>
          </Reveal>
        </section>
      ) : null}

      <section className="section-wrap">
        <div className="collection-material-note">
          <span className="section-label">{t("collection.materialNotesTitle")}</span>
          <p>{materialNotes}</p>
        </div>
        <div className="collection-toolbar">
          <p>{t("collection.count", { count: products.length })}</p>
          <div className="collection-sort" aria-label={t("collection.sortLabel")}>
            {sortOptions.map((option) => (
              <button
                className={sortMode === option.value ? "collection-sort__button collection-sort__button--active" : "collection-sort__button"}
                key={option.value}
                type="button"
                onClick={() => setSortMode(option.value)}
              >
                {t(option.labelKey)}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid product-grid--catalog">
          {sortedProducts.map((product, index) => (
            <ProductCard product={product} locale={locale} priority={index < 4} key={product.id} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getCategories().map((category) => ({ params: { slug: category.slug }, locale: "en" })),
  fallback: false
});

export const getStaticProps: GetStaticProps<CollectionPageProps> = async ({ locale, params }) => {
  const slug = String(params?.slug ?? "");
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { notFound: true };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
      category,
      products: getProductsByCategory(slug)
    }
  };
};
