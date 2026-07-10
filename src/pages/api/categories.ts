import type { NextApiRequest, NextApiResponse } from "next";
import { getCategories } from "@/lib/catalog";
import type { ApiResponse, Category } from "@/lib/types";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Category[]>>
) {
  if (req.method !== "GET") {
    res.status(405).json({
      ok: false,
      error: { code: "method_not_allowed", message: "Only GET is supported." }
    });
    return;
  }

  res.status(200).json({ ok: true, data: getCategories() });
}
