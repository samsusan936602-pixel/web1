export type ProductReview = {
  id: string;
  productId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  authorName: string;
  imageUrls: string[];
  createdAt: string;
  verifiedPurchase: boolean;
};

export type ReviewSubmission = {
  productId: string;
  orderId?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  authorName: string;
  email: string;
};
