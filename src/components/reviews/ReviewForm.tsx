import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { submitProductReview } from "@/lib/api/reviews";
import type { ProductReview, ReviewSubmission } from "@/lib/contracts/reviews";

type ReviewFieldErrors = Partial<Record<"rating" | "title" | "body" | "authorName" | "email" | "orderId", string>>;

type ReviewFormProps = {
  productId: string;
  onSubmitted: (review: ProductReview) => void;
};

const initialFieldErrors: ReviewFieldErrors = {};

export function ReviewForm({ productId, onSubmitted }: ReviewFormProps) {
  const { t } = useTranslation("common");
  const [rating, setRating] = useState<ReviewSubmission["rating"] | 0>(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [email, setEmail] = useState("");
  const [orderId, setOrderId] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ReviewFieldErrors>(initialFieldErrors);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors(initialFieldErrors);
    setMessage("");

    const result = await submitProductReview({
      productId,
      rating: rating as ReviewSubmission["rating"],
      title,
      body,
      authorName,
      email,
      orderId
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setIsError(true);
      setFieldErrors((result.error.fieldErrors ?? {}) as ReviewFieldErrors);
      setMessage(result.error.message);
      return;
    }

    setIsError(false);
    setMessage(t("reviews.form.success"));
    onSubmitted(result.data);
  };

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <div className="preview-form__field">
        <label htmlFor={`review-rating-${productId}`}>{t("reviews.form.rating")}</label>
        <select id={`review-rating-${productId}`} name="rating" value={rating} aria-invalid={Boolean(fieldErrors.rating)} onChange={(event) => setRating(Number(event.target.value) as ReviewSubmission["rating"])}>
          <option value={0}>{t("reviews.form.ratingPlaceholder")}</option>
          {[5, 4, 3, 2, 1].map((value) => (
            <option value={value} key={value}>
              {t("reviews.form.ratingOption", { count: value })}
            </option>
          ))}
        </select>
        {fieldErrors.rating ? <p className="preview-form__error">{fieldErrors.rating}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor={`review-title-${productId}`}>{t("reviews.form.title")}</label>
        <input id={`review-title-${productId}`} name="title" type="text" value={title} aria-invalid={Boolean(fieldErrors.title)} onChange={(event) => setTitle(event.target.value)} />
        {fieldErrors.title ? <p className="preview-form__error">{fieldErrors.title}</p> : null}
      </div>
      <div className="preview-form__field">
        <label htmlFor={`review-body-${productId}`}>{t("reviews.form.body")}</label>
        <textarea id={`review-body-${productId}`} name="body" value={body} aria-invalid={Boolean(fieldErrors.body)} onChange={(event) => setBody(event.target.value)} />
        {fieldErrors.body ? <p className="preview-form__error">{fieldErrors.body}</p> : null}
      </div>
      <div className="review-form__grid">
        <div className="preview-form__field">
          <label htmlFor={`review-author-${productId}`}>{t("reviews.form.authorName")}</label>
          <input id={`review-author-${productId}`} name="authorName" type="text" value={authorName} aria-invalid={Boolean(fieldErrors.authorName)} onChange={(event) => setAuthorName(event.target.value)} />
          {fieldErrors.authorName ? <p className="preview-form__error">{fieldErrors.authorName}</p> : null}
        </div>
        <div className="preview-form__field">
          <label htmlFor={`review-email-${productId}`}>{t("reviews.form.email")}</label>
          <input id={`review-email-${productId}`} name="email" type="email" value={email} aria-invalid={Boolean(fieldErrors.email)} onChange={(event) => setEmail(event.target.value)} />
          {fieldErrors.email ? <p className="preview-form__error">{fieldErrors.email}</p> : null}
        </div>
      </div>
      <div className="preview-form__field">
        <label htmlFor={`review-order-${productId}`}>{t("reviews.form.orderId")}</label>
        <input id={`review-order-${productId}`} name="orderId" type="text" value={orderId} aria-invalid={Boolean(fieldErrors.orderId)} onChange={(event) => setOrderId(event.target.value)} />
        {fieldErrors.orderId ? <p className="preview-form__error">{fieldErrors.orderId}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("reviews.form.submitting") : t("reviews.form.submit")}
      </Button>
      {message ? (
        <p className={`preview-form__message ${isError ? "preview-form__message--error" : ""}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
