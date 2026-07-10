import Image from "next/image";
import Link from "next/link";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Button } from "@/components/Button";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { ProductRail } from "@/components/ProductRail";
import { getCategories, getFeaturedProducts, getProducts, tText } from "@/lib/catalog";
import type { Category, Product } from "@/lib/types";

type HomePageProps = {
  categories: Category[];
  featuredProducts: Product[];
  allProducts: Product[];
};

export default function HomePage({ categories, featuredProducts, allProducts }: HomePageProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const newArrivals = allProducts.slice(-6).reverse();
  const giftableProducts = allProducts.filter((product) => product.price.amount <= 58).slice(0, 6);
  const visualEditProducts = allProducts.slice(6, 10);
  const visualHeroProduct = featuredProducts[1] ?? featuredProducts[0] ?? allProducts[0];

  return (
    <Layout title={`${t("brand")} | ${t("hero.title")}`} description={t("hero.body")}>
      <section className="hero-section">
        <div className="hero-copy motion-enter">
          <h1>{t("hero.title")}</h1>
          <p>{t("hero.body")}</p>
          <div className="hero-actions">
            <Button href="#featured">{t("hero.primary")}</Button>
            <Button href="/collections/entryway-objects" variant="secondary">{t("hero.secondary")}</Button>
          </div>
        </div>
        <div className="hero-media motion-enter motion-enter--delay-1">
          <Image src="/images/signature-hero.png" alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="hero-callout">
            <span>{t("commerce.editorsPick")}</span>
            <strong>{tText(featuredProducts[0].name, locale)}</strong>
          </div>
        </div>
      </section>

      <section className="feature-strip" aria-label={t("commerce.freeShipping")}>
        <span>{t("commerce.freeShipping")}</span>
        <span>{t("commerce.giftWrap")}</span>
        <span>{t("commerce.returns")}</span>
      </section>

      <ProductRail
        title={t("home.newArrivalsTitle")}
        body={t("home.newArrivalsBody")}
        products={newArrivals}
        ctaHref="/collections/scent-glow"
        ctaLabel={t("hero.secondary")}
        locale={locale}
      />

      <ProductRail
        title={t("home.giftableTitle")}
        body={t("home.giftableBody")}
        products={giftableProducts}
        ctaHref="/collections/tabletop-vessels"
        ctaLabel={t("hero.secondary")}
        locale={locale}
      />

      <section className="section-wrap" id="featured">
        <div className="section-heading motion-enter">
          <h2>{t("sections.featured")}</h2>
          <Link href="/collections/entryway-objects">{t("hero.secondary")} <ArrowRight size={17} /></Link>
        </div>
        <div className="product-grid">
          {allProducts.slice(0, 6).map((product, index) => (
            <ProductCard product={product} locale={locale} priority={index < 3} key={product.id} />
          ))}
        </div>
      </section>

      <section className="section-wrap home-visual-edit">
        <div className="home-visual-edit__copy motion-enter">
          <span className="section-label">{t("sections.journal")}</span>
          <h2>{t("home.careBandTitle")}</h2>
          <div className="home-visual-edit__chips" aria-label="Shop compact edits">
            {categories.slice(0, 4).map((category) => (
              <Link href={`/collections/${category.slug}`} key={category.id}>
                {tText(category.name, locale)}
              </Link>
            ))}
          </div>
          <Button href="/care-guide" variant="secondary">{t("home.careBandCta")}</Button>
        </div>
        <div className="home-visual-edit__gallery motion-enter motion-enter--delay-1">
          {visualHeroProduct ? (
            <Link className="home-visual-edit__hero" href={`/products/${visualHeroProduct.slug}`}>
              <Image src={visualHeroProduct.image} alt={tText(visualHeroProduct.name, locale)} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
              <span>{tText(visualHeroProduct.name, locale)}</span>
            </Link>
          ) : null}
          <div className="home-visual-edit__stack">
            {visualEditProducts.slice(0, 3).map((product) => (
              <Link className="home-visual-edit__tile" href={`/products/${product.slug}`} key={product.id}>
                <Image src={product.image} alt={tText(product.name, locale)} fill sizes="(max-width: 900px) 32vw, 160px" />
                <span>{tText(product.name, locale)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    categories: getCategories(),
    featuredProducts: getFeaturedProducts(),
    allProducts: getProducts()
  }
});
