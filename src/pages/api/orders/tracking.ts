import type { NextApiRequest, NextApiResponse } from "next";
import { mockTrackingEvents } from "@/lib/account-service-data";
import type { TrackingEvent } from "@/lib/contracts/orders";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<TrackingEvent[]>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const orderNumber = typeof req.body?.orderNumber === "string" ? req.body.orderNumber.trim() : "";

  if (!email || !orderNumber) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Email and order number are required.",
        fieldErrors: {
          ...(!email ? { email: "Enter the order email." } : {}),
          ...(!orderNumber ? { orderNumber: "Enter the order number." } : {})
        }
      }
    });
    return;
  }

  res.status(200).json({ ok: true, data: mockTrackingEvents });
}
