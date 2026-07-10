import type { NextApiRequest, NextApiResponse } from "next";
import { detectImportWarnings, getMockAdminProducts } from "@/lib/admin-products";
import type { AdminProductRecord, ImportedProductDraft } from "@/lib/contracts/product-import";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<AdminProductRecord[] | AdminProductRecord>>) {
  if (req.method === "GET") {
    res.status(200).json({ ok: true, data: getMockAdminProducts() });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const draft = req.body as ImportedProductDraft;

  if (!draft?.title) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Product title is required.",
        fieldErrors: { title: "Enter a product title." }
      }
    });
    return;
  }

  const warnings = detectImportWarnings(draft);
  res.status(200).json({
    ok: true,
    data: {
      ...draft,
      id: draft.id ?? `draft-${Date.now()}`,
      importStatus: warnings.some((warning) => warning.severity === "error") ? "needs_review" : draft.importStatus,
      updatedAt: new Date().toISOString()
    }
  });
}
