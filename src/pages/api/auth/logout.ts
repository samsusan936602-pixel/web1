import type { NextApiRequest, NextApiResponse } from "next";
import type { ApiResult } from "@/lib/types";

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<{ signedOut: true }>>) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: { code: "server_error", message: "This route accepts sign-out requests only." } });
    return;
  }

  res.status(200).json({ ok: true, data: { signedOut: true } });
}
