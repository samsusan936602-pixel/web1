import type { NextApiRequest, NextApiResponse } from "next";
import { mockAddresses } from "@/lib/account-service-data";
import type { CustomerAddress } from "@/lib/contracts/customer";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerAddress[] | CustomerAddress>>) {
  if (req.method === "GET") {
    res.status(200).json({ ok: true, data: mockAddresses });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const address = req.body as CustomerAddress;
  const fieldErrors: Record<string, string> = {};
  for (const field of ["firstName", "lastName", "address1", "city", "postalCode"] as const) {
    if (!address?.[field]?.trim()) fieldErrors[field] = "Required";
  }

  if (Object.keys(fieldErrors).length) {
    res.status(400).json({ ok: false, error: { code: "validation_error", message: "Address is missing required fields.", fieldErrors } });
    return;
  }

  res.status(200).json({ ok: true, data: { ...address, id: address.id || `addr-${Date.now()}` } });
}
