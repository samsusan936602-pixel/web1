import type {
  NewsletterConfirmRequest,
  NewsletterConfirmResponse,
  NewsletterSubscribeRequest,
  NewsletterSubscribeResponse
} from "../contracts/marketing";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function subscribeNewsletter(payload: NewsletterSubscribeRequest): Promise<ApiResult<NewsletterSubscribeResponse>> {
  return requestJson("/api/newsletter/subscribe", { method: "POST", body: payload });
}

export function confirmNewsletter(payload: NewsletterConfirmRequest): Promise<ApiResult<NewsletterConfirmResponse>> {
  return requestJson("/api/newsletter/confirm", { method: "POST", body: payload });
}
