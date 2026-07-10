import type { NextApiRequest, NextApiResponse } from "next";
import { getMockOrders } from "@/lib/account-service-data";
import type { CustomerOrderSummary } from "@/lib/contracts/orders";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerOrderSummary[]>>) {
  if (req.method !== "GET") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  res.status(200).json({ ok: true, data: getMockOrders() });
}
