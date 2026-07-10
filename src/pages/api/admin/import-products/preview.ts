import type { NextApiRequest, NextApiResponse } from "next";
import { createImportPreview } from "@/lib/admin-products";
import type { ImportPreviewResponse } from "@/lib/contracts/product-import";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<ImportPreviewResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const sourceUrl = typeof req.body?.sourceUrl === "string" ? req.body.sourceUrl.trim() : "";

  if (!sourceUrl || !/^https?:\/\/.+/i.test(sourceUrl)) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Enter a valid AliExpress product URL.",
        fieldErrors: { sourceUrl: "Enter a valid AliExpress product URL." }
      }
    });
    return;
  }

  res.status(200).json({ ok: true, data: createImportPreview(sourceUrl) });
}
