import type { CartItem } from "../types";

export type NewsletterSubscribeRequest = {
  email: string;
  source: "footer" | "checkout" | "journal" | "gift_card";
  acceptsMarketing: boolean;
};

export type NewsletterSubscribeResponse = {
  email: string;
  confirmationToken: string;
  confirmationUrl: string;
};

export type NewsletterConfirmRequest = {
  token: string;
  email: string;
};

export type NewsletterConfirmResponse = {
  email: string;
  confirmed: true;
  preferencesUrl: string;
};

export type CartRecoveryToken = {
  token: string;
  cartLines: CartItem[];
  expiresAt: string;
};
