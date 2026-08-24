import type { NextApiRequest, NextApiResponse } from "next";
import { getStripeClient } from "@/lib/server/stripe";

type Response = {
  status: string;
  paymentStatus: string;
  customerEmail: string | null;
  amountTotal: number | null;
  currency: string | null;
  orderNumber: string;
} | { error: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response>) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const sessionId = typeof req.query.session_id === "string" ? req.query.session_id : "";
  if (!sessionId.startsWith("cs_")) {
    return res.status(400).json({ error: "Invalid checkout session." });
  }

  try {
    const session = await getStripeClient().checkout.sessions.retrieve(sessionId);
    return res.status(200).json({
      status: session.status ?? "unknown",
      paymentStatus: session.payment_status,
      customerEmail: session.customer_details?.email ?? null,
      amountTotal: session.amount_total,
      currency: session.currency,
      orderNumber: session.id
    });
  } catch (error) {
    console.error("Unable to retrieve Stripe Checkout session", error);
    return res.status(404).json({ error: "Checkout session was not found." });
  }
}
