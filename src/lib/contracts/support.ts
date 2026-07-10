export type ReturnRequest = {
  orderNumber: string;
  email: string;
  lineItems: Array<{ lineId: string; quantity: number }>;
  reason: string;
  notes?: string;
  imageUploads: Array<{ fileName: string; contentType: string; size: number }>;
};

export type SupportRequest = {
  topic: "product" | "order" | "accessibility" | "wholesale" | "returns";
  name: string;
  email: string;
  orderNumber?: string;
  message: string;
};

export type SupportResponse = {
  requestId: string;
  status: "received" | "needs_review" | "resolved";
  nextSteps: string[];
};
