import type { NextApiRequest, NextApiResponse } from "next";
import { createCartQuote } from "@/lib/catalog";
import type { ApiResponse, CartItem, CartQuote } from "@/lib/types";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<CartQuote>>
) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: { code: "method_not_allowed", message: "Only POST is supported." }
    });
    return;
  }

  const items = Array.isArray(req.body?.items) ? (req.body.items as CartItem[]) : [];

  res.status(200).json({ ok: true, data: createCartQuote(items) });
}
