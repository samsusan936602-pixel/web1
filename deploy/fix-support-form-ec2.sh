#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/advaninchone"
ENV_FILE="/etc/advaninchone.env"

echo "==> Checking app directory"
cd "$APP_DIR"

echo "==> Writing Brevo mail helper"
mkdir -p src/lib/server
cat > src/lib/server/brevo.ts <<'TS'
type BrevoRecipient = {
  email: string;
  name?: string;
};

type SendBrevoEmailInput = {
  to: BrevoRecipient[];
  subject: string;
  htmlContent: string;
  textContent: string;
  replyTo?: BrevoRecipient;
};

type BrevoSendResponse = {
  messageId: string;
};

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

export function getSupportRecipientEmail() {
  return process.env.SUPPORT_TO_EMAIL?.trim() || "support@advaninchone.com";
}

export function getSupportSenderEmail() {
  return process.env.BREVO_SENDER_EMAIL?.trim() || "support@advaninchone.com";
}

export async function sendBrevoEmail(input: SendBrevoEmailInput): Promise<BrevoSendResponse> {
  const apiKey = process.env.BREVO_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured.");
  }

  const response = await fetch(BREVO_API_URL, {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      sender: {
        name: process.env.BREVO_SENDER_NAME?.trim() || "Advaninchone",
        email: getSupportSenderEmail()
      },
      ...input
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Brevo send failed with ${response.status}: ${detail}`);
  }

  return (await response.json()) as BrevoSendResponse;
}
TS

echo "==> Writing live support API route"
mkdir -p src/pages/api/support
cat > src/pages/api/support/contact.ts <<'TS'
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
      to: [{ email: getSupportRecipientEmail(), name: "Advaninchone Support" }],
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
TS

echo "==> Checking environment"
sudo touch "$ENV_FILE"
if ! sudo grep -q '^BREVO_API_KEY=' "$ENV_FILE"; then
  echo "ERROR: BREVO_API_KEY is missing from $ENV_FILE"
  echo "Paste the Brevo key into $ENV_FILE first, then rerun this script."
  exit 20
fi

sudo grep -q '^BREVO_SENDER_NAME=' "$ENV_FILE" || echo 'BREVO_SENDER_NAME=Advaninchone' | sudo tee -a "$ENV_FILE" >/dev/null
sudo grep -q '^BREVO_SENDER_EMAIL=' "$ENV_FILE" || echo 'BREVO_SENDER_EMAIL=support@advaninchone.com' | sudo tee -a "$ENV_FILE" >/dev/null
sudo grep -q '^SUPPORT_TO_EMAIL=' "$ENV_FILE" || echo 'SUPPORT_TO_EMAIL=support@advaninchone.com' | sudo tee -a "$ENV_FILE" >/dev/null

echo "==> Ensuring systemd loads environment"
sudo mkdir -p /etc/systemd/system/advaninchone.service.d
cat <<'EOF' | sudo tee /etc/systemd/system/advaninchone.service.d/env.conf >/dev/null
[Service]
EnvironmentFile=/etc/advaninchone.env
EOF

echo "==> Preparing disk and permissions"
sudo chown -R ubuntu:ubuntu "$APP_DIR" /home/ubuntu/.npm
rm -rf .next/cache
npm cache clean --force >/dev/null 2>&1 || true

echo "==> Installing dependencies and building"
npm ci
npm run build
npm prune --omit=dev

echo "==> Restarting service"
sudo systemctl daemon-reload
sudo systemctl restart advaninchone
sleep 5

echo "==> Local API test"
curl -sS -X POST http://127.0.0.1:3000/api/support/contact \
  -H "Content-Type: application/json" \
  -d '{"topic":"product","name":"Live Website Form Test","email":"customer-test@example.com","orderNumber":"","message":"Testing the live website support form delivery after deployment."}'
echo
echo "==> Service status"
sudo systemctl is-active advaninchone
df -h /
echo "DONE_SUPPORT_FORM_FIX"
