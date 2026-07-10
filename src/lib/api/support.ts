import type { ReturnRequest, SupportRequest, SupportResponse } from "../contracts/support";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function submitReturnRequest(payload: ReturnRequest): Promise<ApiResult<SupportResponse>> {
  return requestJson("/api/support/return-request", { method: "POST", body: payload });
}

export function submitSupportRequest(payload: SupportRequest): Promise<ApiResult<SupportResponse>> {
  return requestJson("/api/support/contact", { method: "POST", body: payload });
}
