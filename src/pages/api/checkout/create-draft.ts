import type { NextApiRequest, NextApiResponse } from "next";
import type { CreateCheckoutDraftRequest, CheckoutDraft } from "@/lib/contracts/checkout";
import { createStoredCheckoutDraft } from "@/lib/mock-checkout";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CheckoutDraft>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route creates checkout drafts only." } });
    return;
  }

  const payload = req.body as Partial<CreateCheckoutDraftRequest>;
  const fieldErrors: Record<string, string> = {};

  if (!Array.isArray(payload.cartLines) || payload.cartLines.length === 0) {
    fieldErrors.cartLines = "Add at least one item before checkout.";
  }

  if (!payload.contactEmail?.trim() || !payload.contactEmail.includes("@")) {
    fieldErrors.contactEmail = "Enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: { code: "validation_error", message: "Please complete checkout contact details.", fieldErrors }
    });
    return;
  }

  const cartLines = payload.cartLines as CreateCheckoutDraftRequest["cartLines"];
  const contactEmail = (payload.contactEmail as string).trim();

  res.status(200).json({
    ok: true,
    data: createStoredCheckoutDraft(cartLines, contactEmail)
  });
}
