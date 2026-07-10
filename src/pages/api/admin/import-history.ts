import type { NextApiRequest, NextApiResponse } from "next";
import { getMockImportHistory } from "@/lib/admin-products";
import type { ImportJob } from "@/lib/contracts/product-import";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<ImportJob[]>>) {
  if (req.method !== "GET") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  res.status(200).json({ ok: true, data: getMockImportHistory() });
}
