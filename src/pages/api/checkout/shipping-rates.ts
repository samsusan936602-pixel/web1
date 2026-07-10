import type { NextApiRequest, NextApiResponse } from "next";
import type { ShippingAddress, ShippingRate, ShippingRatesRequest } from "@/lib/contracts/checkout";
import { getShippingRatesForDraft } from "@/lib/mock-checkout";
import type { ApiResult } from "@/lib/types";

const requiredAddressFields: Array<keyof ShippingAddress> = [
  "firstName",
  "lastName",
  "address1",
  "city",
  "state",
  "postalCode",
  "country",
  "phone"
];

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<ShippingRate[]>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route returns checkout shipping rates only." } });
    return;
  }

  const payload = req.body as Partial<ShippingRatesRequest>;
  const fieldErrors: Record<string, string> = {};

  if (!payload.draftId?.trim()) fieldErrors.draftId = "Create a checkout draft before selecting shipping.";

  for (const field of requiredAddressFields) {
    if (!payload.shippingAddress?.[field]?.trim()) {
      fieldErrors[field] = "This field is required.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: { code: "validation_error", message: "Please complete the shipping address.", fieldErrors }
    });
    return;
  }

  const rates = getShippingRatesForDraft(payload.draftId as string, payload.shippingAddress as ShippingAddress);

  if (!rates) {
    res.status(404).json({ ok: false, error: { code: "not_found", message: "Checkout draft was not found." } });
    return;
  }

  res.status(200).json({ ok: true, data: rates });
}
