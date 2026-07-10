import type { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductEditForm } from "@/components/admin/ProductEditForm";
import { getMockAdminProducts } from "@/lib/admin-products";
import type { AdminProductRecord } from "@/lib/contracts/product-import";

type AdminProductEditPageProps = {
  product: AdminProductRecord;
};

export default function AdminProductEditPage({ product }: AdminProductEditPageProps) {
  return (
    <AdminShell title="Edit product draft" description="Polish copy, verify variants, order sample images, and confirm publish readiness.">
      <ProductEditForm initialDraft={product} />
    </AdminShell>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getMockAdminProducts().map((product) => ({ params: { id: product.id }, locale: "en" })),
  fallback: false
});

export const getStaticProps: GetStaticProps<AdminProductEditPageProps> = async ({ locale, params }) => {
  const product = getMockAdminProducts().find((candidate) => candidate.id === String(params?.id));

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
      product
    }
  };
};
