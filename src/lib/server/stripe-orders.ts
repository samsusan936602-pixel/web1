import { mkdir, open, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import type Stripe from "stripe";

function orderDirectory() {
  return process.env.STRIPE_ORDER_STORE_DIR?.trim() || path.join(process.cwd(), "data", "stripe-orders");
}

function safeFileName(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, "_");
}

export async function claimOrderNotification(sessionId: string) {
  const directory = orderDirectory();
  await mkdir(directory, { recursive: true });

  try {
    const marker = await open(path.join(directory, `${safeFileName(sessionId)}.notified`), "wx");
    await marker.close();
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      return false;
    }

    throw error;
  }
}

export async function releaseOrderNotification(sessionId: string) {
  await rm(path.join(orderDirectory(), `${safeFileName(sessionId)}.notified`), { force: true });
}

export async function savePaidOrder(session: Stripe.Checkout.Session, lines: Stripe.LineItem[]) {
  const directory = orderDirectory();
  await mkdir(directory, { recursive: true });

  const order = {
    sessionId: session.id,
    paymentStatus: session.payment_status,
    currency: session.currency,
    amountSubtotal: session.amount_subtotal,
    amountTax: session.total_details?.amount_tax ?? 0,
    amountShipping: session.total_details?.amount_shipping ?? 0,
    amountTotal: session.amount_total,
    customer: {
      email: session.customer_details?.email ?? null,
      name: session.customer_details?.name ?? null,
      address: session.customer_details?.address ?? null
    },
    shipping: session.collected_information?.shipping_details ?? null,
    created: session.created,
    lineItems: lines.map((line) => ({
      description: line.description,
      quantity: line.quantity,
      amountSubtotal: line.amount_subtotal,
      amountTax: line.amount_tax,
      amountTotal: line.amount_total,
      currency: line.currency,
      priceId: typeof line.price === "string" ? line.price : line.price?.id ?? null
    }))
  };

  await writeFile(
    path.join(directory, `${safeFileName(session.id)}.json`),
    `${JSON.stringify(order, null, 2)}\n`,
    "utf8"
  );
}
