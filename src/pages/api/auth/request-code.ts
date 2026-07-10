import type { NextApiRequest, NextApiResponse } from "next";
import type { RequestVerificationCodeRequest, RequestVerificationCodeResponse } from "@/lib/contracts/auth";
import type { ApiResult } from "@/lib/types";

const validIntents = new Set(["login", "register", "password_reset"]);

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<RequestVerificationCodeResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route accepts code requests only." } });
    return;
  }

  const payload = req.body as Partial<RequestVerificationCodeRequest>;
  const email = payload.email?.trim() ?? "";
  const fieldErrors: Record<string, string> = {};

  if (!email || !email.includes("@")) fieldErrors.email = "Enter a valid email address.";
  if (!payload.intent || !validIntents.has(payload.intent)) fieldErrors.intent = "Choose a valid verification intent.";

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: { code: "validation_error", message: "Please complete the code request.", fieldErrors }
    });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      email,
      expiresInSeconds: 600,
      resendAvailableInSeconds: 30
    }
  });
}
