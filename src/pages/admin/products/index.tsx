import type { GetStaticProps } from "next";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AdminShell } from "@/components/admin/AdminShell";
import { getMockAdminProducts } from "@/lib/admin-products";
import type { AdminProductRecord } from "@/lib/contracts/product-import";

type AdminProductsPageProps = {
  products: AdminProductRecord[];
};

export default function AdminProductsPage({ products }: AdminProductsPageProps) {
  return (
    <AdminShell title="Admin products" description="Review imported product drafts, status, SKU health, and publish readiness before anything becomes visible.">
      <div className="admin-table" role="table" aria-label="Admin products">
        {products.map((product) => (
          <article className="admin-table__row" key={product.id}>
            <div>
              <span className="section-label">{product.importStatus.replaceAll("_", " ")}</span>
              <h2>{product.title}</h2>
              <p>{product.variants.length} variants · {product.images.length} images · {product.sourceSku || "Missing source SKU"}</p>
            </div>
            <Link className="button button--secondary" href={`/admin/products/${product.id}/edit`}>
              Edit draft
            </Link>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}

export const getStaticProps: GetStaticProps<AdminProductsPageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    products: getMockAdminProducts()
  }
});
