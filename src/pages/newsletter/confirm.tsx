import Link from "next/link";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { useEffect, useState } from "react";
import { confirmNewsletter } from "@/lib/api/newsletter";
import { Layout } from "@/components/Layout";

export default function NewsletterConfirmPage() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [message, setMessage] = useState(t("pages.newsletterConfirm.pending"));
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const token = typeof router.query.token === "string" ? router.query.token : "";
    const email = typeof router.query.email === "string" ? router.query.email : "";

    if (!router.isReady) return;

    async function confirm() {
      const result = await confirmNewsletter({ token, email });

      if (!result.ok) {
        setIsError(true);
        setMessage(result.error.message);
        return;
      }

      setIsError(false);
      setMessage(t("pages.newsletterConfirm.success", { email: result.data.email }));
    }

    confirm();
  }, [router.isReady, router.query.email, router.query.token, t]);

  return (
    <Layout title={`${t("pages.newsletterConfirm.title")} | ${t("brand")}`} description={t("pages.newsletterConfirm.intro")}>
      <section className="content-page content-page--trust trust-page">
        <div className="content-page__hero">
          <span className="section-label">{t("brand")}</span>
          <h1>{t("pages.newsletterConfirm.title")}</h1>
          <p>{t("pages.newsletterConfirm.intro")}</p>
        </div>
        <div className="content-page__inline-form">
          <div className={`preview-form__message ${isError ? "preview-form__message--error" : ""}`} role="status">
            {message}
          </div>
          <div className="newsletter-confirm-actions">
            <Link className="button button--primary" href="/materials">
              {t("pages.newsletterConfirm.materialsCta")}
            </Link>
            <Link className="button button--secondary" href="/care-guide">
              {t("home.careBandCta")}
            </Link>
          </div>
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
