import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { WishlistGrid } from "@/components/account/WishlistGrid";
import { mockWishlist } from "@/lib/account-service-data";

export default function AccountWishlistPage() {
  return (
    <Layout title="Wishlist | ADVANINCH ONE" description="Saved products for later.">
      <section className="content-page">
        <div className="content-page__hero">
          <span className="section-label">Account</span>
          <h1>Wishlist</h1>
          <p>Save favorite products, remove them, and keep variant choices ready for the future backend.</p>
        </div>
        <WishlistGrid initialWishlist={mockWishlist} />
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
