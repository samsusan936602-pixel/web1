import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AccountDashboard } from "@/components/account/AccountDashboard";
import { Layout } from "@/components/Layout";

export default function AccountDashboardPage() {
  return (
    <Layout mainClassName="account-page">
      <AccountDashboard />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
