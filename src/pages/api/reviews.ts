import type { NextApiRequest, NextApiResponse } from "next";
import type { ProductReview, ReviewSubmission } from "@/lib/contracts/reviews";
import type { ApiResult } from "@/lib/types";

const reviewStore: ProductReview[] = [
  {
    id: "review-landing-tray",
    productId: "prod-001",
    rating: 5,
    title: "The entry finally has a rhythm",
    body: "The tray is small enough for our console but still holds keys, sunglasses, and the mail we need to remember.",
    authorName: "Maya",
    imageUrls: [],
    createdAt: "2026-06-12",
    verifiedPurchase: true
  },
  {
    id: "review-oil-lamp",
    productId: "prod-002",
    rating: 4,
    title: "A warm little evening detail",
    body: "The smoked glass catches the low light beautifully. It feels considered without taking over the table.",
    authorName: "Theo",
    imageUrls: [],
    createdAt: "2026-06-18",
    verifiedPurchase: true
  },
  {
    id: "review-desk-mat",
    productId: "prod-003",
    rating: 5,
    title: "Softens the whole desk",
    body: "It gives my work surface a boundary and makes the brass paper rail feel more intentional.",
    authorName: "Rowan",
    imageUrls: [],
    createdAt: "2026-06-24",
    verifiedPurchase: false
  }
];

function validateReviewSubmission(payload: Partial<ReviewSubmission>): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!payload.rating || payload.rating < 1 || payload.rating > 5) fieldErrors.rating = "Choose a rating.";
  if (!payload.title?.trim()) fieldErrors.title = "Add a short review title.";
  if (!payload.body?.trim() || payload.body.trim().length < 20) fieldErrors.body = "Write at least 20 characters about the piece.";
  if (!payload.authorName?.trim()) fieldErrors.authorName = "Add the name to show with the review.";
  if (!payload.email?.trim() || !payload.email.includes("@")) fieldErrors.email = "Enter a valid email address.";

  return fieldErrors;
}

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResult<ProductReview[] | ProductReview>>) {
  if (req.method === "GET") {
    const productId = String(req.query.productId ?? "");
    const reviews = productId ? reviewStore.filter((review) => review.productId === productId) : reviewStore;
    res.status(200).json({ ok: true, data: reviews });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({
      ok: false,
      error: { code: "server_error", message: "This route accepts review reads and submissions only." }
    });
    return;
  }

  const payload = req.body as Partial<ReviewSubmission>;
  const fieldErrors = validateReviewSubmission(payload);

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: {
        code: "validation_error",
        message: "Please complete the required review details.",
        fieldErrors
      }
    });
    return;
  }

  const review: ProductReview = {
    id: `review-${Date.now().toString(36)}`,
    productId: payload.productId ?? "unknown",
    rating: payload.rating as ProductReview["rating"],
    title: payload.title?.trim() ?? "",
    body: payload.body?.trim() ?? "",
    authorName: payload.authorName?.trim() ?? "",
    imageUrls: [],
    createdAt: new Date().toISOString(),
    verifiedPurchase: Boolean(payload.orderId?.trim())
  };

  reviewStore.unshift(review);
  res.status(200).json({ ok: true, data: review });
}
