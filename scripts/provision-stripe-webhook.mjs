import { writeFile } from "node:fs/promises";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
const siteUrl = process.env.SITE_URL?.trim()?.replace(/\/$/, "");
const outputPath = process.argv[2];

if (!secretKey || !siteUrl || !outputPath) {
  throw new Error("STRIPE_SECRET_KEY, SITE_URL, and an output path are required.");
}

const stripe = new Stripe(secretKey);
const endpointUrl = `${siteUrl}/api/stripe/webhook`;
const existing = (await stripe.webhookEndpoints.list({ limit: 100 })).data.find((endpoint) => endpoint.url === endpointUrl);

if (existing) {
  throw new Error("A Stripe webhook endpoint already exists for this URL. Configure its signing secret in STRIPE_WEBHOOK_SECRET.");
}

const endpoint = await stripe.webhookEndpoints.create({
  url: endpointUrl,
  enabled_events: ["checkout.session.completed", "checkout.session.async_payment_succeeded"]
});

if (!endpoint.secret) {
  throw new Error("Stripe did not return a webhook signing secret.");
}

await writeFile(outputPath, `STRIPE_WEBHOOK_SECRET=${endpoint.secret}\n`, { encoding: "utf8", mode: 0o600 });
console.log(`Created Stripe webhook endpoint for ${endpointUrl}.`);
