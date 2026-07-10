import type { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";
import { OrderDetail } from "@/components/account/OrderDetail";
import { getMockOrderDetail, getMockOrders } from "@/lib/account-service-data";
import type { CustomerOrderDetail } from "@/lib/contracts/orders";

type AccountOrderDetailPageProps = {
  order: CustomerOrderDetail;
};

export default function AccountOrderDetailPage({ order }: AccountOrderDetailPageProps) {
  return (
    <Layout title={`${order.orderNumber} | ADVANINCH ONE`} description="Order detail and tracking events.">
      <section className="content-page">
        <div className="content-page__hero">
          <span className="section-label">Account order</span>
          <h1>{order.orderNumber}</h1>
          <p>Line items, delivery address, tracking events, and support actions for this order.</p>
        </div>
        <OrderDetail orderId={order.orderId} initialOrder={order} />
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getMockOrders().map((order) => ({ params: { orderId: order.orderId }, locale: "en" })),
  fallback: false
});

export const getStaticProps: GetStaticProps<AccountOrderDetailPageProps> = async ({ locale, params }) => {
  const order = getMockOrderDetail(String(params?.orderId ?? ""));

  if (!order) {
    return { notFound: true };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
      order
    }
  };
};
