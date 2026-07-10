import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { PurchaseDisclosure } from "@/components/PurchaseDisclosure";
import { ProductMediaGallery } from "@/components/product/ProductMediaGallery";
import { ProductSkuPanel } from "@/components/product/ProductSkuPanel";
import { ProductVariantSelector } from "@/components/product/ProductVariantSelector";
import { ProductReviews } from "@/components/reviews/ProductReviews";
import { useCart } from "@/context/CartContext";
import { formatMoney, getProductBySlug, getProducts, getProductsByCategory, tText } from "@/lib/catalog";
import type { Product } from "@/lib/types";

type ProductPageProps = {
  product: Product;
  relatedProducts: Product[];
};

export default function ProductPage({ product, relatedProducts }: ProductPageProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const { addItem } = useCart();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.options ?? []).map((option) => [option.name, option.values[0] ?? ""]))
  );
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | undefined>();
  const selectedVariant = useMemo(
    () =>
      (product.variants ?? []).find((variant) =>
        Object.entries(selectedOptions).every(([name, value]) => variant.optionValues[name] === value)
      ),
    [product.variants, selectedOptions]
  );
  const displayedPrice = selectedVariant
    ? { amount: selectedVariant.price, currency: selectedVariant.currency }
    : product.price;
  const selectedSku = selectedVariant?.sku || product.sku;
  const selectedImage = selectedGalleryImage || selectedVariant?.image || product.image;

  const handleOptionSelect = (name: string, value: string) => {
    setSelectedOptions((currentOptions) => ({
      ...currentOptions,
      [name]: value
    }));
  };

  return (
    <Layout title={`${tText(product.name, locale)} | ${t("brand")}`} description={tText(product.summary, locale)}>
      <section className="product-detail">
        <div className="product-detail__media-column">
          <ProductMediaGallery
            images={[product.image, ...(product.galleryImages ?? []), ...(product.variants ?? []).map((variant) => variant.image)]}
            selectedImage={selectedImage}
            alt={tText(product.name, locale)}
            palette={product.palette}
            onSelect={setSelectedGalleryImage}
          />
        </div>
        <div className="product-detail__copy product-detail__purchase-panel">
          <span className="section-label">{t("commerce.editorsPick")}</span>
          <h1>{tText(product.name, locale)}</h1>
          <p>{tText(product.description, locale)}</p>
          <div className="product-detail__purchase-summary">
            <strong className="product-price">{formatMoney(displayedPrice, locale)}</strong>
            <ProductSkuPanel sku={selectedSku} variant={selectedVariant} />
          </div>
          <ProductVariantSelector options={product.options ?? []} selectedOptions={selectedOptions} onChange={handleOptionSelect} />
          <div className="product-actions">
            <Button
              className="product-actions__primary"
              onClick={() =>
                addItem({
                  productId: product.id,
                  variantId: selectedVariant?.id ?? selectedVariant?.sku,
                  sku: selectedSku,
                  selectedOptions,
                  unitPrice: displayedPrice,
                  image: selectedImage
                })
              }
            >
              {t("commerce.addToCart")}
            </Button>
            <Link className="product-detail__secondary-link" href={`/collections/${product.categorySlug}`}>
              {t("hero.secondary")}
            </Link>
          </div>
          <ul className="product-details-list product-detail__highlights">
            {product.details.map((detail) => (
              <li key={detail.en}>{tText(detail, locale)}</li>
            ))}
          </ul>
          <PurchaseDisclosure compact includeSafety />
        </div>
        <div className="product-detail__details-column">
          <div className="product-meta-panel" aria-label={t("product.details")}>
            <div>
              <span>{t("product.material")}</span>
              <p>{tText(product.material, locale)}</p>
            </div>
            <div>
              <span>{t("product.dimensions")}</span>
              <p>{tText(product.dimensions, locale)}</p>
            </div>
            <div>
              <span>{t("product.care")}</span>
              <p>{tText(product.care, locale)}</p>
            </div>
            <div>
              <span>{t("product.bestFor")}</span>
              <p>{tText(product.bestFor, locale)}</p>
            </div>
            <div>
              <span>{t("product.giftNote")}</span>
              <p>{tText(product.giftNote, locale)}</p>
            </div>
          </div>
          <ProductSkuPanel specifications={product.specifications ?? []} />
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-heading">
          <h2>{t("sections.related")}</h2>
        </div>
        <div className="product-grid product-grid--compact">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard product={relatedProduct} locale={locale} key={relatedProduct.id} />
          ))}
        </div>
      </section>
      <ProductReviews productId={product.id} />
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getProducts().map((product) => ({ params: { slug: product.slug }, locale: "en" })),
  fallback: false
});

export const getStaticProps: GetStaticProps<ProductPageProps> = async ({ locale, params }) => {
  const slug = String(params?.slug ?? "");
  const product = getProductBySlug(slug);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
      product,
      relatedProducts: getProductsByCategory(product.categorySlug).filter((candidate) => candidate.id !== product.id).slice(0, 3)
    }
  };
};
