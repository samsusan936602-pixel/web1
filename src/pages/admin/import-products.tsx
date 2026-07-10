import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductImportForm } from "@/components/admin/ProductImportForm";

export default function ImportProductsPage() {
  return (
    <AdminShell title="Import products" description="Preview AliExpress source products, normalize SKU/spec/image data, and keep drafts internal until reviewed.">
      <ProductImportForm />
    </AdminShell>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
