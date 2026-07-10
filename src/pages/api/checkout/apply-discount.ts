import type { NextApiRequest, NextApiResponse } from "next";
import type { ApplyDiscountRequest, DiscountCodeResult } from "@/lib/contracts/checkout";
import { applyStoredDiscount, getStoredCheckoutDraft } from "@/lib/mock-checkout";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<DiscountCodeResult>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route applies checkout discounts only." } });
    return;
  }

  const payload = req.body as Partial<ApplyDiscountRequest>;
  const code = payload.code?.trim().toUpperCase() ?? "";

  if (!payload.draftId || !getStoredCheckoutDraft(payload.draftId)) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Checkout draft was not found." } });
    return;
  }

  if (!code) {
    res.status(400).json({
      ok: false,
      error: { code: "validation_error", message: "Enter a discount code.", fieldErrors: { code: "Enter a discount code." } }
    });
    return;
  }

  if (code === "EXPIRED") {
    res.status(400).json({
      ok: false,
      error: { code: "expired", message: "This discount code has expired.", fieldErrors: { code: "This code has expired." } }
    });
    return;
  }

  if (code !== "WELCOME10") {
    res.status(400).json({
      ok: false,
      error: { code: "validation_error", message: "That discount code is not valid.", fieldErrors: { code: "Use WELCOME10 to preview a valid discount." } }
    });
    return;
  }

  const result = applyStoredDiscount(payload.draftId, code);

  if (!result) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Checkout draft was not found." } });
    return;
  }

  res.status(200).json({ ok: true, data: result });
}
