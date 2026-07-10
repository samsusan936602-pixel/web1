import type { NextApiRequest, NextApiResponse } from "next";
import type { SupportRequest, SupportResponse } from "@/lib/contracts/support";
import { getSupportRecipientEmail, sendBrevoEmail } from "@/lib/server/brevo";
import type { ApiResult } from "@/lib/types";

const validTopics = new Set(["product", "order", "accessibility", "wholesale", "returns"]);
const SUPPORT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const SUPPORT_RATE_LIMIT_MAX = 5;
const SUPPORT_NAME_MAX_LENGTH = 100;
const SUPPORT_EMAIL_MAX_LENGTH = 254;
const SUPPORT_ORDER_NUMBER_MAX_LENGTH = 100;
const SUPPORT_MESSAGE_MAX_LENGTH = 5000;

type SupportRateLimitEntry = {
  count: number;
  resetAt: number;
};

const supportRateLimitGlobal = globalThis as typeof globalThis & {
  __advaninchOneSupportRateLimit?: Map<string, SupportRateLimitEntry>;
};

const supportRateLimitStore = supportRateLimitGlobal.__advaninchOneSupportRateLimit ?? new Map<string, SupportRateLimitEntry>();
supportRateLimitGlobal.__advaninchOneSupportRateLimit = supportRateLimitStore;

function getClientIp(req: NextApiRequest) {
  const forwardedFor = req.headers["x-forwarded-for"];
  const forwardedValue = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor?.split(",")[0];
  return forwardedValue?.trim() || req.socket.remoteAddress || "unknown";
}

function pruneRateLimitStore(now: number) {
  if (supportRateLimitStore.size < 1000) return;

  for (const [clientId, entry] of supportRateLimitStore) {
    if (entry.resetAt <= now) supportRateLimitStore.delete(clientId);
  }

  while (supportRateLimitStore.size >= 1000) {
    const oldestClientId = supportRateLimitStore.keys().next().value as string | undefined;
    if (!oldestClientId) break;
    supportRateLimitStore.delete(oldestClientId);
  }
}

function consumeSupportRateLimit(clientId: string, now = Date.now()) {
  pruneRateLimitStore(now);
  const existing = supportRateLimitStore.get(clientId);

  if (!existing || existing.resetAt <= now) {
    supportRateLimitStore.set(clientId, { count: 1, resetAt: now + SUPPORT_RATE_LIMIT_WINDOW_MS });
    return 0;
  }

  if (existing.count >= SUPPORT_RATE_LIMIT_MAX) {
    return Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  }

  existing.count += 1;
  return 0;
}

function isEmail(value: string | undefined): value is string {
  return Boolean(value?.trim() && value.includes("@") && value.includes("."));
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateSupportRequest(payload: Partial<SupportRequest>): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!payload.topic || !validTopics.has(payload.topic)) fieldErrors.topic = "Choose a support topic.";
  if (!payload.name?.trim()) fieldErrors.name = "Enter your name.";
  else if (payload.name.trim().length > SUPPORT_NAME_MAX_LENGTH) fieldErrors.name = "Keep your name under 100 characters.";
  if (!isEmail(payload.email)) fieldErrors.email = "Enter a valid email address.";
  else if (payload.email.trim().length > SUPPORT_EMAIL_MAX_LENGTH) fieldErrors.email = "Enter an email address under 254 characters.";
  if ((payload.topic === "order" || payload.topic === "returns") && !payload.orderNumber?.trim()) {
    fieldErrors.orderNumber = "Enter the order number for order or return questions.";
  }
  if (payload.orderNumber?.trim() && payload.orderNumber.trim().length > SUPPORT_ORDER_NUMBER_MAX_LENGTH) {
    fieldErrors.orderNumber = "Keep the order number under 100 characters.";
  }
  if (!payload.message?.trim() || payload.message.trim().length < 12) {
    fieldErrors.message = "Add a short message with at least 12 characters.";
  } else if (payload.message.trim().length > SUPPORT_MESSAGE_MAX_LENGTH) {
    fieldErrors.message = "Keep the message under 5,000 characters.";
  }

  return fieldErrors;
}

function formatTopic(topic: SupportRequest["topic"]) {
  return topic.charAt(0).toUpperCase() + topic.slice(1);
}

function buildSupportEmail(payload: SupportRequest, requestId: string) {
  const orderNumber = payload.orderNumber?.trim() || "Not provided";
  const topic = formatTopic(payload.topic);
  const safeMessage = escapeHtml(payload.message.trim()).replace(/\n/g, "<br />");

  return {
    subject: `[${requestId}] ${topic} support request from ${payload.name.trim()}`,
    textContent: [
      `Request ID: ${requestId}`,
      `Topic: ${topic}`,
      `Name: ${payload.name.trim()}`,
      `Customer email: ${payload.email.trim()}`,
      `Order number: ${orderNumber}`,
      "",
      "Message:",
      payload.message.trim()
    ].join("\n"),
    htmlContent: `
      <h2>Support request ${escapeHtml(requestId)}</h2>
      <table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
        <tr><td><strong>Topic</strong></td><td>${escapeHtml(topic)}</td></tr>
        <tr><td><strong>Name</strong></td><td>${escapeHtml(payload.name.trim())}</td></tr>
        <tr><td><strong>Customer email</strong></td><td>${escapeHtml(payload.email.trim())}</td></tr>
        <tr><td><strong>Order number</strong></td><td>${escapeHtml(orderNumber)}</td></tr>
      </table>
      <h3>Message</h3>
      <p>${safeMessage}</p>
    `
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<SupportResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: {
        code: "server_error",
        message: "This route accepts support messages only."
      }
    });
    return;
  }

  const retryAfterSeconds = consumeSupportRateLimit(getClientIp(req));
  if (retryAfterSeconds > 0) {
    res.setHeader("Retry-After", String(retryAfterSeconds));
    res.status(429).json({
      ok: false,
      error: {
        code: "rate_limited",
        message: "Too many support requests were submitted. Please wait before trying again."
      }
    });
    return;
  }

  const payload = (req.body && typeof req.body === "object" ? req.body : {}) as Partial<SupportRequest>;
  const fieldErrors = validateSupportRequest(payload);

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Please complete the required support details.",
        fieldErrors
      }
    });
    return;
  }

  const supportRequest = payload as SupportRequest;
  const requestId = `SUP-${Date.now().toString(36).toUpperCase()}`;
  const emailContent = buildSupportEmail(supportRequest, requestId);

  try {
    await sendBrevoEmail({
      to: [{ email: getSupportRecipientEmail(), name: "ADVANINCH ONE Customer Support" }],
      replyTo: { email: supportRequest.email.trim(), name: supportRequest.name.trim() },
      ...emailContent
    });
  } catch {
    res.status(502).json({
      ok: false,
      error: {
        code: "server_error",
        message: "The support message could not be sent. Please try again or email support@advaninchone.com."
      }
    });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      requestId,
      status: "received",
      nextSteps: [
        "The support team will review the message.",
        "A reply will be sent to the email address provided.",
        "Order-specific questions will be matched to the order number when supplied."
      ]
    }
  });
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb"
    }
  }
};
