import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { OrderList } from "@/components/account/OrderList";
import { getMockOrders } from "@/lib/account-service-data";
import type { CustomerOrderSummary } from "@/lib/contracts/orders";

type AccountOrdersPageProps = {
  orders: CustomerOrderSummary[];
};

export default function AccountOrdersPage({ orders }: AccountOrdersPageProps) {
  return (
    <Layout title="Orders | ADVANINCH ONE" description="View recent orders and fulfillment status.">
      <section className="content-page">
        <div className="content-page__hero">
          <span className="section-label">Account</span>
          <h1>Orders</h1>
          <p>Review recent orders, shipment state, totals, and support actions tied to each purchase.</p>
        </div>
        <OrderList initialOrders={orders} />
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<AccountOrdersPageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    orders: getMockOrders()
  }
});
