import type { GetStaticProps } from "next";
import Image from "next/image";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";

const reviewStories = [
  {
    title: "The entry finally has a place to land",
    body: "The tray and wall hook changed the first minute after coming home. Keys, mail, and the light tote all have an obvious place without making the hallway feel styled for a photo.",
    detail: "Entryway objects",
    author: "Maya"
  },
  {
    title: "Giftable without feeling generic",
    body: "The material note, scale details, and quiet wrapping made the vase feel personal enough for a host gift. It looked considered before it ever reached the shelf.",
    detail: "Glass and ceramic",
    author: "Elliot"
  },
  {
    title: "A calmer work surface",
    body: "The linen mat and brass rail gave loose papers a home and made the desk feel finished without becoming precious. It still works like a desk.",
    detail: "Desk accents",
    author: "Rowan"
  }
];

export default function ReviewsPage() {
  const { t } = useTranslation("common");

  return (
    <Layout title={`${t("pages.reviews.title")} | ${t("brand")}`} description={t("pages.reviews.intro")}>
      <section className="content-page content-page--reviews">
        <div className="content-page__hero-shell">
          <div className="content-page__hero">
            <span className="section-label">{t("brand")}</span>
            <h1>{t("pages.reviews.title")}</h1>
            <p>{t("pages.reviews.intro")}</p>
            <ul className="content-page__highlights" aria-label="Review highlights">
              <li>Scale and material notes</li>
              <li>Gift-readiness feedback</li>
              <li>Daily-use customer context</li>
            </ul>
          </div>
          <figure className="content-page__hero-media">
            <Image
              src="/images/pages/studio-shelf.jpg"
              alt="A styled shelf with books, a sculptural vessel, dried stems, and open negative space."
              fill
              priority
              sizes="(max-width: 900px) 100vw, 38vw"
              style={{ objectPosition: "center 48%" }}
            />
            <figcaption>Reviews focused on real surfaces</figcaption>
          </figure>
        </div>
        <div className="review-story-grid">
          {reviewStories.map((story) => (
            <article className="review-card" key={story.title}>
              <span className="review-card__stars">5.0 rating</span>
              <h2>{story.title}</h2>
              <p>{story.body}</p>
              <strong>{story.detail}</strong>
              <small>{t("reviews.byline", { name: story.author })}</small>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"]))
  }
});
