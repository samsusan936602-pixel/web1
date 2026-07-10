import type { NextApiRequest, NextApiResponse } from "next";
import type { NewsletterConfirmRequest, NewsletterConfirmResponse } from "@/lib/contracts/marketing";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<NewsletterConfirmResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: { code: "server_error", message: "This route accepts newsletter confirmations only." }
    });
    return;
  }

  const payload = req.body as Partial<NewsletterConfirmRequest>;

  if (!payload.email?.trim() || !payload.token?.trim()) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Confirmation link is missing newsletter details.",
        fieldErrors: {
          email: payload.email?.trim() ? "" : "Email is required.",
          token: payload.token?.trim() ? "" : "Confirmation token is required."
        }
      }
    });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      email: payload.email.trim(),
      confirmed: true,
      preferencesUrl: "/account"
    }
  });
}
