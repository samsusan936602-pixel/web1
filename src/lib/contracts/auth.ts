import type { ApiResult } from "../types";

export type AuthIntent = "login" | "register" | "password_reset";

export type CustomerSession = {
  customerId: string;
  email: string;
  firstName: string;
  lastName: string;
  acceptsMarketing: boolean;
};

export type RequestVerificationCodeRequest = {
  email: string;
  intent: AuthIntent;
};

export type RequestVerificationCodeResponse = {
  email: string;
  expiresInSeconds: number;
  resendAvailableInSeconds: number;
};

export type VerifyCodeRequest = {
  email: string;
  code: string;
  intent: AuthIntent;
};

export type VerifyCodeResponse = {
  verified: true;
  customer?: CustomerSession;
};

export type RegisterCustomerRequest = {
  email: string;
  firstName: string;
  lastName: string;
  acceptsMarketing: boolean;
  verificationToken: string;
};

export type LoginCustomerRequest = {
  email: string;
  verificationToken: string;
};

export type AuthResult<T> = ApiResult<T>;
