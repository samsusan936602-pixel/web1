import type { NextApiRequest, NextApiResponse } from "next";
import { detectImportWarnings, getMockAdminProducts } from "@/lib/admin-products";
import type { AdminProductRecord, ImportedProductDraft } from "@/lib/contracts/product-import";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<AdminProductRecord>>) {
  const id = String(req.query.id ?? "");

  if (req.method === "GET") {
    const product = getMockAdminProducts().find((candidate) => candidate.id === id);
    if (!product) {
      res.status(404).json({ ok: false, error: { code: "not_found", message: "Product draft was not found." } });
      return;
    }
    res.status(200).json({ ok: true, data: product });
    return;
  }

  if (req.method !== "PUT") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const draft = req.body as ImportedProductDraft;
  const warnings = detectImportWarnings(draft);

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

  res.status(200).json({
    ok: true,
    data: {
      ...draft,
      id,
      importStatus: warnings.some((warning) => warning.severity === "error") ? "needs_review" : draft.importStatus,
      updatedAt: new Date().toISOString()
    }
  });
}
