import type { ProductReview, ReviewSubmission } from "../contracts/reviews";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function getProductReviews(productId: string): Promise<ApiResult<ProductReview[]>> {
  return requestJson(`/api/reviews?productId=${encodeURIComponent(productId)}`);
}

export function submitProductReview(payload: ReviewSubmission): Promise<ApiResult<ProductReview>> {
  return requestJson("/api/reviews", { method: "POST", body: payload });
}
