import { useTranslation } from "next-i18next/pages";
import Image from "next/image";
import type { ReactNode } from "react";
import { Layout } from "./Layout";

type ContentSection = {
  title: string;
  body: string;
  items?: string[];
  note?: string;
};

type ContentPageMedia = {
  image: string;
  alt: string;
  label: string;
  position?: string;
};

type ContentPageProps = {
  pageKey:
    | "about"
    | "careGuide"
    | "giftWrapping"
    | "shippingReturns"
    | "faq"
    | "orderTracking"
    | "paymentMethods"
    | "privacyPolicy"
    | "yourPrivacyChoices"
    | "terms"
    | "accessibilityStatement"
    | "returns"
    | "contactSupport"
    | "shippingPolicy"
    | "returnPolicy"
    | "sizeGuide"
    | "dimensionsGuide";
  variant?: "standard" | "trust";
  children?: ReactNode;
};

const contentPageMedia: Partial<Record<ContentPageProps["pageKey"], ContentPageMedia>> = {
  about: {
    image: "/images/pages/studio-shelf.jpg",
    alt: "A styled studio shelf with books, a sculptural vessel, dried stems, and edited objects.",
    label: "Edited surfaces, useful objects",
    position: "center 48%"
  },
  careGuide: {
    image: "/images/pages/table-care.jpg",
    alt: "A candlelit table with glassware, flowers, and layered textiles.",
    label: "Care that keeps pieces in use",
    position: "center 44%"
  },
  shippingReturns: {
    image: "/images/lookbook/entryway-landing.jpg",
    alt: "A calm entryway with natural wood flooring, wall storage, and a narrow surface.",
    label: "Clear delivery, calm returns",
    position: "center 52%"
  },
  faq: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Answers before checkout",
    position: "center 45%"
  },
  orderTracking: {
    image: "/images/lookbook/entryway-landing.jpg",
    alt: "A calm entryway with a door, wall storage, and a narrow surface for everyday arrivals.",
    label: "Tracking from packing to arrival",
    position: "center 52%"
  },
  contactSupport: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Support with useful context",
    position: "center 45%"
  },
  privacyPolicy: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Privacy written plainly",
    position: "center 45%"
  },
  yourPrivacyChoices: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Privacy choices in one place",
    position: "center 45%"
  },
  terms: {
    image: "/images/pages/studio-shelf.jpg",
    alt: "A styled studio shelf with books, a sculptural vessel, dried stems, and edited objects.",
    label: "Terms without guesswork",
    position: "center 48%"
  },
  shippingPolicy: {
    image: "/images/lookbook/entryway-landing.jpg",
    alt: "A calm entryway with natural wood flooring, wall storage, and a narrow surface.",
    label: "Packed for small, fragile objects",
    position: "center 52%"
  },
  returnPolicy: {
    image: "/images/lookbook/entryway-landing.jpg",
    alt: "A calm entryway with natural wood flooring, wall storage, and a narrow surface.",
    label: "A return path with care",
    position: "center 52%"
  },
  sizeGuide: {
    image: "/images/pages/studio-shelf.jpg",
    alt: "A styled studio shelf with books, a sculptural vessel, dried stems, and edited objects.",
    label: "Scale for real surfaces",
    position: "center 48%"
  },
  dimensionsGuide: {
    image: "/images/pages/studio-shelf.jpg",
    alt: "A styled studio shelf with books, a sculptural vessel, dried stems, and edited objects.",
    label: "Measure before you place",
    position: "center 48%"
  },
  accessibilityStatement: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Readable, reachable, responsive",
    position: "center 45%"
  },
  paymentMethods: {
    image: "/images/pages/support-desk.jpg",
    alt: "A considered desk with organized tools, devices, notes, and warm task lighting.",
    label: "Payment context before checkout",
    position: "center 45%"
  },
  returns: {
    image: "/images/lookbook/entryway-landing.jpg",
    alt: "A calm entryway with natural wood flooring, wall storage, and a narrow surface.",
    label: "Return help with order context",
    position: "center 52%"
  }
};

export function ContentPage({ pageKey, variant = "standard", children }: ContentPageProps) {
  const { t } = useTranslation("common");
  const title = t(`pages.${pageKey}.title`);
  const intro = t(`pages.${pageKey}.intro`);
  const sections = t(`pages.${pageKey}.sections`, { returnObjects: true }) as ContentSection[];
  const highlightValue = t(`pages.${pageKey}.highlights`, { returnObjects: true });
  const highlights = Array.isArray(highlightValue) ? (highlightValue as string[]) : [];
  const media = contentPageMedia[pageKey];

  return (
    <Layout title={`${title} | ${t("brand")}`} description={intro}>
      <section className={`content-page content-page--${variant} ${variant === "trust" ? "trust-page" : ""}`}>
        <div className="content-page__hero-shell">
          <div className="content-page__hero">
            <span className="section-label">{t("brand")}</span>
            <h1>{title}</h1>
            <p>{intro}</p>
            {highlights.length ? (
              <ul className="content-page__highlights" aria-label={`${title} highlights`}>
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {media ? (
            <figure className="content-page__hero-media">
              <Image
                src={media.image}
                alt={media.alt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 38vw"
                style={{ objectPosition: media.position ?? "center" }}
              />
              <figcaption>{media.label}</figcaption>
            </figure>
          ) : null}
        </div>
        {children ? <div className="content-page__inline-form">{children}</div> : null}
        <div className="content-page__sections">
          {sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {section.items?.length ? (
                <ul className="content-page__list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.note ? <p className="content-page__note">{section.note}</p> : null}
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
