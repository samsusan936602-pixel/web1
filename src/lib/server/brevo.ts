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
        name: process.env.BREVO_SENDER_NAME?.trim() || "ADVANINCH ONE",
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
