import type { NextApiRequest, NextApiResponse } from "next";
import { detectImportWarnings } from "@/lib/admin-products";
import type { ImportedProductDraft, ImportJob } from "@/lib/contracts/product-import";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<ImportJob>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const draft = req.body as ImportedProductDraft;

  if (!draft?.sourceUrl || !draft?.title) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Import draft is missing required fields.",
        fieldErrors: { title: "Title and source URL are required." }
      }
    });
    return;
  }

  const warnings = detectImportWarnings(draft);
  res.status(200).json({
    ok: true,
    data: {
      id: `import-${Date.now()}`,
      source: "aliexpress",
      sourceUrl: draft.sourceUrl,
      status: warnings.some((warning) => warning.severity === "error") ? "failed" : "succeeded",
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString(),
      importedProductId: draft.id,
      warnings
    }
  });
}
