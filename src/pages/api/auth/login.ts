import type { NextApiRequest, NextApiResponse } from "next";
import type { CustomerSession, LoginCustomerRequest } from "@/lib/contracts/auth";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerSession>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route accepts login submissions only." } });
    return;
  }

  const payload = req.body as Partial<LoginCustomerRequest>;
  const email = payload.email?.trim() ?? "";
  const fieldErrors: Record<string, string> = {};

  if (!email || !email.includes("@")) fieldErrors.email = "Enter a valid email address.";
  if (!payload.verificationToken?.trim()) fieldErrors.verificationToken = "Verify your email before logging in.";

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({ ok: false, error: { code: "validation_error", message: "Please complete the login details.", fieldErrors } });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      customerId: "cus_preview",
      email,
      firstName: "Avery",
      lastName: "Stone",
      acceptsMarketing: true
    }
  });
}
