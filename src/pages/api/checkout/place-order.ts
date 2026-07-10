import type { NextApiRequest, NextApiResponse } from "next";
import type { PlaceOrderRequest, PlaceOrderResponse } from "@/lib/contracts/checkout";
import { placeStoredOrder } from "@/lib/mock-checkout";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<PlaceOrderResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route places checkout orders only." } });
    return;
  }

  const payload = req.body as Partial<PlaceOrderRequest>;
  const order = payload.draftId ? placeStoredOrder(payload.draftId) : undefined;

  if (!order) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Checkout draft was not found." } });
    return;
  }

  res.status(200).json({ ok: true, data: order });
}
