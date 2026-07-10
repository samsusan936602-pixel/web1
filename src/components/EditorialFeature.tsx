import { Button } from "./Button";

type EditorialFeatureProps = {
  eyebrow: string;
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
};

export function EditorialFeature({ eyebrow, title, body, ctaHref, ctaLabel }: EditorialFeatureProps) {
  return (
    <section className="editorial-feature">
      <div>
        <span className="section-label">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <Button href={ctaHref} variant="secondary">{ctaLabel}</Button>
    </section>
  );
}
