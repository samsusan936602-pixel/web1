import Link from "next/link";
import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Layout } from "@/components/Layout";

export default function AccountPage() {
  const { t } = useTranslation("common");

  return (
    <Layout title={`${t("brand")} | ${t("account.landing.title")}`} description={t("account.landing.subtitle")} mainClassName="account-page">
      <section className="account-landing">
        <div className="account-landing__hero">
          <span className="section-label">{t("nav.account")}</span>
          <h1>{t("account.landing.title")}</h1>
          <p>{t("account.landing.subtitle")}</p>
          <div className="account-landing__actions">
            <Link className="button button--primary" href="/account/login">
              {t("account.auth.login")}
            </Link>
            <Link className="button button--secondary" href="/account/register">
              {t("account.auth.register")}
            </Link>
          </div>
        </div>
        <div className="account-landing__benefits">
          {["orders", "gifting", "care"].map((key) => (
            <article className="account-benefit" key={key}>
              <span className="section-label">{t(`account.landing.${key}.label`)}</span>
              <p>{t(`account.landing.${key}.body`)}</p>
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
