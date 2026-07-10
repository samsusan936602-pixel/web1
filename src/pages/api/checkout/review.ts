import type { NextApiRequest, NextApiResponse } from "next";
import type { CheckoutDraft, ReviewCheckoutRequest } from "@/lib/contracts/checkout";
import { reviewStoredCheckout } from "@/lib/mock-checkout";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CheckoutDraft>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route reviews checkout drafts only." } });
    return;
  }

  const payload = req.body as Partial<ReviewCheckoutRequest>;
  const draft = payload.draftId ? reviewStoredCheckout(payload.draftId) : undefined;

  if (!draft) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Checkout draft was not found." } });
    return;
  }

  res.status(200).json({ ok: true, data: draft });
}
