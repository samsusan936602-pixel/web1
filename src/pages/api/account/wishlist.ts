import type { NextApiRequest, NextApiResponse } from "next";
import { mockWishlist } from "@/lib/account-service-data";
import type { WishlistItem } from "@/lib/contracts/customer";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<WishlistItem[]>>) {
  if (req.method === "GET") {
    res.status(200).json({ ok: true, data: mockWishlist });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "Method not allowed." } });
    return;
  }

  const wishlist = Array.isArray(req.body) ? (req.body as WishlistItem[]) : [];
  res.status(200).json({ ok: true, data: wishlist.filter((item) => typeof item.productId === "string") });
}
