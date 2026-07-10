import type {
  CustomerSession,
  LoginCustomerRequest,
  RegisterCustomerRequest,
  RequestVerificationCodeRequest,
  RequestVerificationCodeResponse,
  VerifyCodeRequest,
  VerifyCodeResponse
} from "../contracts/auth";
import type { ApiResult } from "../types";
import { requestJson } from "./client";

export function requestVerificationCode(payload: RequestVerificationCodeRequest): Promise<ApiResult<RequestVerificationCodeResponse>> {
  return requestJson("/api/auth/request-code", { method: "POST", body: payload });
}

export function verifyCode(payload: VerifyCodeRequest): Promise<ApiResult<VerifyCodeResponse>> {
  return requestJson("/api/auth/verify-code", { method: "POST", body: payload });
}

export function registerCustomer(payload: RegisterCustomerRequest): Promise<ApiResult<CustomerSession>> {
  return requestJson("/api/auth/register", { method: "POST", body: payload });
}

export function loginCustomer(payload: LoginCustomerRequest): Promise<ApiResult<CustomerSession>> {
  return requestJson("/api/auth/login", { method: "POST", body: payload });
}

export function logoutCustomer(): Promise<ApiResult<{ signedOut: true }>> {
  return requestJson("/api/auth/logout", { method: "POST" });
}

export function getCurrentCustomer(): Promise<ApiResult<CustomerSession | null>> {
  return requestJson("/api/auth/me");
}
