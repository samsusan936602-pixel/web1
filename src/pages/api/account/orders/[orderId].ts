import type { NextApiRequest, NextApiResponse } from "next";
import { getMockOrderDetail } from "@/lib/account-service-data";
import type { CustomerOrderDetail } from "@/lib/contracts/orders";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerOrderDetail>>) {
  const order = getMockOrderDetail(String(req.query.orderId ?? ""));

  if (!order) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Order was not found." } });
    return;
  }

  res.status(200).json({ ok: true, data: order });
}
