import type { NextApiRequest, NextApiResponse } from "next";
import type { VerifyCodeRequest, VerifyCodeResponse } from "@/lib/contracts/auth";
import type { ApiResult } from "@/lib/types";

const validIntents = new Set(["login", "register", "password_reset"]);

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<VerifyCodeResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route accepts verification submissions only." } });
    return;
  }

  const payload = req.body as Partial<VerifyCodeRequest>;
  const email = payload.email?.trim() ?? "";
  const fieldErrors: Record<string, string> = {};

  if (!email || !email.includes("@")) fieldErrors.email = "Enter a valid email address.";
  if (!payload.code?.trim() || payload.code.trim().length !== 6) fieldErrors.code = "Enter the 6-digit code.";
  if (!payload.intent || !validIntents.has(payload.intent)) fieldErrors.intent = "Choose a valid verification intent.";

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({ ok: false, error: { code: "validation_error", message: "Please complete the verification details.", fieldErrors } });
    return;
  }

  if (payload.code === "000000") {
    res.status(400).json({ ok: false, error: { code: "expired", message: "That code has expired. Request a fresh code.", fieldErrors: { code: "That code has expired." } } });
    return;
  }

  if (payload.code !== "123456") {
    res.status(400).json({ ok: false, error: { code: "validation_error", message: "That code does not match.", fieldErrors: { code: "Enter the code sent to your email." } } });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      verified: true,
      customer:
        payload.intent === "login"
          ? {
              customerId: "cus_preview",
              email,
              firstName: "Avery",
              lastName: "Stone",
              acceptsMarketing: true
            }
          : undefined
    }
  });
}
