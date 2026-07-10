import type { NextApiRequest, NextApiResponse } from "next";
import type { SupportRequest, SupportResponse } from "@/lib/contracts/support";
import { getSupportRecipientEmail, sendBrevoEmail } from "@/lib/server/brevo";
import type { ApiResult } from "@/lib/types";

const validTopics = new Set(["product", "order", "accessibility", "wholesale", "returns"]);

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
  if (!isEmail(payload.email)) fieldErrors.email = "Enter a valid email address.";
  if ((payload.topic === "order" || payload.topic === "returns") && !payload.orderNumber?.trim()) {
    fieldErrors.orderNumber = "Enter the order number for order or return questions.";
  }
  if (!payload.message?.trim() || payload.message.trim().length < 12) {
    fieldErrors.message = "Add a short message with at least 12 characters.";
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

  const payload = req.body as Partial<SupportRequest>;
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
