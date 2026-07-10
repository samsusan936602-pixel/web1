import { useEffect, useState } from "react";
import { getCustomerOrder } from "@/lib/api/orders";
import { formatMoney } from "@/lib/catalog";
import type { CustomerOrderDetail as CustomerOrderDetailType } from "@/lib/contracts/orders";

type OrderDetailProps = {
  orderId: string;
  initialOrder: CustomerOrderDetailType;
};

export function OrderDetail({ orderId, initialOrder }: OrderDetailProps) {
  const [order, setOrder] = useState(initialOrder);

  useEffect(() => {
    getCustomerOrder(orderId).then((result) => {
      if (result.ok) setOrder(result.data);
    });
  }, [orderId]);

  return (
    <div className="account-service-detail">
      <section className="admin-panel">
        <span className="section-label">{order.status}</span>
        <h2>{order.orderNumber}</h2>
        <p>{order.fulfillmentStatus}</p>
        <div className="cart-summary-list">
          {order.lines.map((line) => (
            <div key={`${line.productId}-${line.variantId ?? "default"}`}>
              <span>{line.title} x {line.quantity}</span>
              <strong>{formatMoney(line.price, "en")}</strong>
            </div>
          ))}
          <div>
            <span>Total</span>
            <strong>{formatMoney(order.billingSummary.total, "en")}</strong>
          </div>
        </div>
      </section>
      <section className="admin-panel">
        <h2>Tracking events</h2>
        <ol className="tracking-timeline">
          {order.trackingEvents.map((event) => (
            <li key={event.id}>
              <strong>{event.label}</strong>
              <span>{new Date(event.occurredAt).toLocaleString("en-US")}</span>
              {event.location ? <small>{event.location}</small> : null}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
