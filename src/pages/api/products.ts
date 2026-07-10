import type { NextApiRequest, NextApiResponse } from "next";
import { getProducts, searchProducts } from "@/lib/catalog";
import type { ApiResponse, Product } from "@/lib/types";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Product[]>>
) {
  if (req.method !== "GET") {
    res.status(405).json({
      ok: false,
      error: { code: "method_not_allowed", message: "Only GET is supported." }
    });
    return;
  }

  const query = typeof req.query.q === "string" ? req.query.q : "";
  const data = query ? searchProducts(query) : getProducts();

  res.status(200).json({ ok: true, data });
}
