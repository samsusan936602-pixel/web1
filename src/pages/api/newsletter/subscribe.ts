import type { NextApiRequest, NextApiResponse } from "next";
import type { NewsletterSubscribeRequest, NewsletterSubscribeResponse } from "@/lib/contracts/marketing";
import type { ApiResult } from "@/lib/types";

function isEmail(value: string | undefined): value is string {
  return Boolean(value?.trim() && value.includes("@") && value.includes("."));
}

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<NewsletterSubscribeResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: { code: "server_error", message: "This route accepts newsletter subscriptions only." }
    });
    return;
  }

  const payload = req.body as Partial<NewsletterSubscribeRequest>;

  if (!isEmail(payload.email)) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Enter a valid email address to join the newsletter.",
        fieldErrors: { email: "Enter a valid email address." }
      }
    });
    return;
  }

  const token = Buffer.from(`${payload.email}:newsletter`).toString("base64url").slice(0, 18);

  res.status(200).json({
    ok: true,
    data: {
      email: payload.email.trim(),
      confirmationToken: token,
      confirmationUrl: `/newsletter/confirm?token=${encodeURIComponent(token)}&email=${encodeURIComponent(payload.email.trim())}`
    }
  });
}
