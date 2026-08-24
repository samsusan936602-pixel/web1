import type { NextApiRequest, NextApiResponse } from "next";
import { createStripeCheckoutLines, getShippingOption, getSiteUrl, getStripeClient, normalizeCartItems } from "@/lib/server/stripe";

type Response = { clientSecret: string } | { error: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response>) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const items = normalizeCartItems(req.body?.items);
    const { quote, lineItems } = createStripeCheckoutLines(items);
    const stripe = getStripeClient();
    const siteUrl = getSiteUrl();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      ui_mode: "embedded_page",
      locale: "en",
      line_items: lineItems,
      billing_address_collection: "auto",
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [getShippingOption(quote.shipping.amount)],
      automatic_tax: { enabled: true },
      adaptive_pricing: { enabled: false },
      customer_creation: "always",
      submit_type: "pay",
      redirect_on_completion: "always",
      return_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        storefront: "advaninchone.com",
        item_count: String(quote.lines.reduce((total, line) => total + line.quantity, 0))
      }
    });

    if (!session.client_secret) {
      throw new Error("Stripe did not return an embedded checkout client secret.");
    }

    return res.status(200).json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error("Unable to create Stripe Checkout session", error);
    const message = error instanceof Error && /cart|unavailable|limit/i.test(error.message)
      ? error.message
      : "Secure checkout is temporarily unavailable. Please try again.";
    return res.status(400).json({ error: message });
  }
}
