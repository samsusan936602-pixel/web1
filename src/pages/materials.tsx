import Link from "next/link";
import Image from "next/image";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { getMaterialGuides } from "@/lib/content";
import { getProductBySlug, tText } from "@/lib/catalog";
import type { MaterialGuide } from "@/lib/contracts/content";
import type { Product } from "@/lib/types";

type MaterialsPageProps = {
  guides: MaterialGuide[];
};

export default function MaterialsPage({ guides }: MaterialsPageProps) {
  const { t } = useTranslation("common");
  const router = useRouter();

  return (
    <Layout title={`${t("pages.materials.title")} | ${t("brand")}`} description={t("pages.materials.intro")}>
      <section className="content-page content-page--materials">
        <div className="content-page__hero-shell">
          <div className="content-page__hero">
            <span className="section-label">{t("brand")}</span>
            <h1>{t("pages.materials.title")}</h1>
            <p>{t("pages.materials.intro")}</p>
            <ul className="content-page__highlights" aria-label="Material highlights">
              <li>Care by finish and surface</li>
              <li>Best uses by room moment</li>
              <li>Durability notes before checkout</li>
            </ul>
          </div>
          <figure className="content-page__hero-media">
            <Image
              src="/images/pages/studio-shelf.jpg"
              alt="A styled shelf with a ceramic vessel, books, dried stems, and a small accent box."
              fill
              priority
              sizes="(max-width: 900px) 100vw, 38vw"
              style={{ objectPosition: "center 48%" }}
            />
            <figcaption>Materials chosen for real surfaces</figcaption>
          </figure>
        </div>
        <div className="materials-guide-grid">
          {guides.map((guide, index) => {
            const relatedProducts = guide.relatedProductSlugs
              .map((slug) => getProductBySlug(slug))
              .filter((product): product is Product => Boolean(product));

            return (
              <article className="material-guide" key={guide.material.en}>
                <div className="material-guide__image">
                  <Image
                    src={guide.image}
                    alt={`${tText(guide.material, router.locale)} material reference`}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h2>{tText(guide.material, router.locale)}</h2>
                <dl>
                  <div>
                    <dt>{t("pages.materials.care")}</dt>
                    <dd>{tText(guide.care, router.locale)}</dd>
                  </div>
                  <div>
                    <dt>{t("pages.materials.durability")}</dt>
                    <dd>{tText(guide.durability, router.locale)}</dd>
                  </div>
                  <div>
                    <dt>{t("pages.materials.bestUses")}</dt>
                    <dd>{tText(guide.bestUses, router.locale)}</dd>
                  </div>
                </dl>
                <div className="material-guide__links">
                  {relatedProducts.map((product) => (
                    <Link href={`/products/${product.slug}`} key={product.slug}>
                      {tText(product.name, router.locale)}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<MaterialsPageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    guides: getMaterialGuides()
  }
});
