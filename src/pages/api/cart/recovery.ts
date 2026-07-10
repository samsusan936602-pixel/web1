import type { NextApiRequest, NextApiResponse } from "next";
import type { CartRecoveryToken } from "@/lib/contracts/marketing";
import type { ApiResult, CartItem } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<CartRecoveryToken>>) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: { code: "server_error", message: "This route accepts cart recovery requests only." }
    });
    return;
  }

  const cartLines = Array.isArray(req.body?.cartLines) ? (req.body.cartLines as CartItem[]) : [];

  if (cartLines.length === 0) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Add at least one item before saving a bag.",
        fieldErrors: { cartLines: "Cart lines are required." }
      }
    });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      token: `CART-${Date.now().toString(36).toUpperCase()}`,
      cartLines,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString()
    }
  });
}
