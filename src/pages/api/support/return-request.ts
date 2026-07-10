import type { NextApiRequest, NextApiResponse } from "next";
import type { ReturnRequest, SupportResponse } from "@/lib/contracts/support";
import type { ApiResult } from "@/lib/types";

type ReturnFieldErrors = Record<string, string>;

function validateReturnRequest(payload: Partial<ReturnRequest>): ReturnFieldErrors {
  const fieldErrors: ReturnFieldErrors = {};

  if (!payload.orderNumber?.trim()) fieldErrors.orderNumber = "Enter the order number from your confirmation email.";
  if (!payload.email?.trim()) fieldErrors.email = "Enter the email address used for the order.";
  if (!payload.reason?.trim()) fieldErrors.reason = "Choose the closest return reason.";
  if (!payload.lineItems?.length) fieldErrors.lineItem = "Enter at least one item from the order.";
  if (!payload.imageUploads?.length) fieldErrors.imageFileName = "Add an image file name so support can prepare the upload request.";

  return fieldErrors;
}

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<SupportResponse>>) {
  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: {
        code: "server_error",
        message: "This route accepts return request submissions only."
      }
    });
    return;
  }

  const payload = req.body as Partial<ReturnRequest>;
  const fieldErrors = validateReturnRequest(payload);

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Please complete the required return details.",
        fieldErrors
      }
    });
    return;
  }

  res.status(200).json({
    ok: true,
    data: {
      requestId: `RET-${Date.now().toString(36).toUpperCase()}`,
      status: "received",
      nextSteps: [
        "Support will review the order and item details.",
        "A return label or next question will be sent by email.",
        "Keep fragile pieces packed until the return path is confirmed."
      ]
    }
  });
}
