import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { AddressBook } from "@/components/account/AddressBook";
import { mockAddresses } from "@/lib/account-service-data";

export default function AccountAddressesPage() {
  return (
    <Layout title="Addresses | ADVANINCH ONE" description="Manage saved shipping addresses.">
      <section className="content-page">
        <div className="content-page__hero">
          <span className="section-label">Account</span>
          <h1>Addresses</h1>
          <p>Add, edit, delete, and mark default shipping addresses through the customer account adapter.</p>
        </div>
        <AddressBook initialAddresses={mockAddresses} />
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
