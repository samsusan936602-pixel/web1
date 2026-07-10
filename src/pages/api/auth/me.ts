import type { NextApiRequest, NextApiResponse } from "next";
import type { CustomerSession } from "@/lib/contracts/auth";
import type { ApiResult } from "@/lib/types";

export default function handler(_req: NextApiRequest, res: NextApiResponse<ApiResult<CustomerSession | null>>) {
  res.status(200).json({
    ok: true,
    data: {
      customerId: "cus_preview",
      email: "avery@example.com",
      firstName: "Avery",
      lastName: "Stone",
      acceptsMarketing: true
    }
  });
}
