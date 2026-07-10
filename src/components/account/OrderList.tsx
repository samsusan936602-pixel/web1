import Link from "next/link";
import { useEffect, useState } from "react";
import { getCustomerOrders } from "@/lib/api/orders";
import { formatMoney } from "@/lib/catalog";
import type { CustomerOrderSummary } from "@/lib/contracts/orders";

type OrderListProps = {
  initialOrders: CustomerOrderSummary[];
};

export function OrderList({ initialOrders }: OrderListProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getCustomerOrders().then((result) => {
      if (result.ok) setOrders(result.data);
      else setMessage(result.error.message);
    });
  }, []);

  if (orders.length === 0) {
    return <p className="preview-form__message">No orders yet. Saved orders will appear here after checkout.</p>;
  }

  return (
    <div className="admin-table account-service-list">
      {message ? <p className="preview-form__message preview-form__message--error">{message}</p> : null}
      {orders.map((order) => (
        <article className="admin-table__row" key={order.orderId}>
          <div>
            <span className="section-label">{order.status}</span>
            <h2>{order.orderNumber}</h2>
            <p>{new Date(order.placedAt).toLocaleDateString("en-US")} · {order.itemCount} items · {order.fulfillmentStatus}</p>
          </div>
          <strong>{formatMoney(order.total, "en")}</strong>
          <Link className="button button--secondary" href={`/account/orders/${order.orderId}`}>
            View order
          </Link>
        </article>
      ))}
    </div>
  );
}
