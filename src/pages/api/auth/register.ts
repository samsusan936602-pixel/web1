import type { NextApiRequest, NextApiResponse } from "next";
import type { CustomerSession, RegisterCustomerRequest } from "@/lib/contracts/auth";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerSession>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route accepts registration submissions only." } });
    return;
  }

  const payload = req.body as Partial<RegisterCustomerRequest>;
  const email = payload.email?.trim() ?? "";
  const firstName = payload.firstName?.trim() ?? "";
  const lastName = payload.lastName?.trim() ?? "";
  const fieldErrors: Record<string, string> = {};

  if (!email || !email.includes("@")) fieldErrors.email = "Enter a valid email address.";
  if (!firstName) fieldErrors.firstName = "Enter a first name.";
  if (!lastName) fieldErrors.lastName = "Enter a last name.";
  if (!payload.verificationToken?.trim()) fieldErrors.verificationToken = "Verify your email before creating the account.";

  if (email.toLowerCase() === "exists@example.com") {
    res.status(409).json({ ok: false, error: { code: "conflict", message: "An account already exists for this email.", fieldErrors: { email: "Use login for this email." } } });
    return;
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({ ok: false, error: { code: "validation_error", message: "Please complete the registration details.", fieldErrors } });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      customerId: `cus_${Date.now().toString(36)}`,
      email,
      firstName,
      lastName,
      acceptsMarketing: Boolean(payload.acceptsMarketing)
    }
  });
}
