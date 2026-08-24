import type { NextApiRequest, NextApiResponse } from "next";
import { sendBrevoEmail, getSupportRecipientEmail } from "@/lib/server/brevo";
import { claimOrderNotification, releaseOrderNotification, savePaidOrder } from "@/lib/server/stripe-orders";
import { getStripeClient } from "@/lib/server/stripe";
import type Stripe from "stripe";

export const config = {
  api: {
    bodyParser: false
  }
};

function readRawBody(req: NextApiRequest) {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function escapeHtml(value: string | null | undefined) {
  return (value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character] ?? character);
}

function formatUsd(cents: number | null) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format((cents ?? 0) / 100);
}

async function notifyPaidOrder(session: Stripe.Checkout.Session) {
  if (session.payment_status !== "paid") {
    return;
  }

  const shouldNotify = await claimOrderNotification(session.id);
  if (!shouldNotify) {
    return;
  }

  try {
    const stripe = getStripeClient();
    const lineItems = (await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 })).data;
    await savePaidOrder(session, lineItems);

    const customerEmail = session.customer_details?.email ?? "Not provided";
    const customerName = session.customer_details?.name ?? "Customer";
    const orderLines = lineItems
      .map((line) => `${escapeHtml(line.description)} x${line.quantity ?? 0} - ${formatUsd(line.amount_total)}`)
      .join("<br />");

    await sendBrevoEmail({
      to: [{ email: getSupportRecipientEmail(), name: "ADVANINCH ONE Support" }],
      subject: `New paid order ${session.id}`,
      textContent: `New paid order ${session.id}\nCustomer: ${customerName} <${customerEmail}>\nTotal: ${formatUsd(session.amount_total)}`,
      htmlContent: `<h1>New paid order</h1><p><strong>Order:</strong> ${escapeHtml(session.id)}<br /><strong>Customer:</strong> ${escapeHtml(customerName)} &lt;${escapeHtml(customerEmail)}&gt;<br /><strong>Total:</strong> ${formatUsd(session.amount_total)}</p><p>${orderLines}</p>`
    });

    if (session.customer_details?.email) {
      await sendBrevoEmail({
        to: [{ email: session.customer_details.email, name: session.customer_details.name ?? undefined }],
        subject: `Your ADVANINCH ONE order ${session.id}`,
        textContent: `Thank you for your order. Your payment of ${formatUsd(session.amount_total)} was received. Order reference: ${session.id}.`,
        htmlContent: `<h1>Thank you for your order</h1><p>Your payment of <strong>${formatUsd(session.amount_total)}</strong> was received.</p><p>Order reference: <strong>${escapeHtml(session.id)}</strong></p><p>${orderLines}</p>`
      });
    }
  } catch (error) {
    await releaseOrderNotification(session.id);
    throw error;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).send("Method not allowed.");
  }

  const signature = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!webhookSecret || typeof signature !== "string") {
    return res.status(400).send("Webhook signature is missing.");
  }

  let event: Stripe.Event;
  try {
    event = getStripeClient().webhooks.constructEvent(await readRawBody(req), signature, webhookSecret);
  } catch (error) {
    console.error("Invalid Stripe webhook signature", error);
    return res.status(400).send("Invalid webhook signature.");
  }

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      await notifyPaidOrder(event.data.object as Stripe.Checkout.Session);
    }
  } catch (error) {
    console.error("Stripe webhook handling failed", error);
    return res.status(500).send("Webhook handling failed.");
  }

  return res.status(200).json({ received: true });
}
