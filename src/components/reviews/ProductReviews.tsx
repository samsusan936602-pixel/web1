import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { getProductReviews } from "@/lib/api/reviews";
import type { ProductReview } from "@/lib/contracts/reviews";
import { ReviewForm } from "./ReviewForm";

type ProductReviewsProps = {
  productId: string;
};

const reviewGuidance = [
  "Mention the surface, shelf, or room where it lives.",
  "Share notes on scale, material feel, and daily use.",
  "Add care or gifting context if it helped your decision."
];

function renderStars(rating: number): string {
  return "★★★★★".slice(0, rating).padEnd(5, "☆");
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const { t } = useTranslation("common");
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadReviews() {
      setIsLoading(true);
      const result = await getProductReviews(productId);

      if (!isMounted) return;

      setIsLoading(false);

      if (!result.ok) {
        setError(result.error.message);
        return;
      }

      setReviews(result.data);
    }

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((total, review) => total + review.rating, 0) / reviews.length;
  }, [reviews]);

  return (
    <section className="section-wrap review-section" aria-labelledby="product-reviews-heading">
      <div className="section-heading section-heading--with-copy">
        <div>
          <h2 id="product-reviews-heading">{t("reviews.productTitle")}</h2>
          <p>{reviews.length > 0 ? t("reviews.summary", { count: reviews.length, rating: averageRating.toFixed(1) }) : t("reviews.empty")}</p>
        </div>
      </div>

      <div className="review-layout review-shell">
        <div className="review-list review-summary-card" aria-live="polite">
          {isLoading ? <p className="muted">{t("reviews.loading")}</p> : null}
          {error ? <p className="preview-form__message preview-form__message--error">{error}</p> : null}
          {!isLoading && !error && reviews.length === 0 ? <p className="review-empty">{t("reviews.emptyState")}</p> : null}
          {!isLoading && !error && reviews.length === 0 ? (
            <ul className="review-guidance" aria-label="Helpful review prompts">
              {reviewGuidance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <div>
                <span className="review-card__stars" aria-label={t("reviews.ratingLabel", { rating: review.rating })}>
                  {renderStars(review.rating)}
                </span>
                {review.verifiedPurchase ? <span className="review-card__verified">{t("reviews.verified")}</span> : null}
              </div>
              <h3>{review.title}</h3>
              <p>{review.body}</p>
              <small>{t("reviews.byline", { name: review.authorName })}</small>
            </article>
          ))}
        </div>
        <div className="review-form-panel">
          <ReviewForm productId={productId} onSubmitted={(review) => setReviews((current) => [review, ...current])} />
        </div>
      </div>
    </section>
  );
}
