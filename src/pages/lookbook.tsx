import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { LookbookGrid } from "@/components/content/LookbookGrid";
import { Layout } from "@/components/Layout";
import { getLookbookEntries } from "@/lib/content";
import type { LookbookEntry } from "@/lib/contracts/content";

type LookbookPageProps = {
  entries: LookbookEntry[];
};

type StylingPrinciple = {
  label: string;
  body: string;
};

export default function LookbookPage({ entries }: LookbookPageProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const principles = t("pages.lookbook.principles", { returnObjects: true }) as StylingPrinciple[];

  return (
    <Layout title={`${t("pages.lookbook.title")} | ${t("brand")}`} description={t("pages.lookbook.intro")}>
      <section className="content-page content-page--lookbook">
        <div className="content-page__hero">
          <span className="section-label">{t("brand")}</span>
          <h1>{t("pages.lookbook.title")}</h1>
          <p>{t("pages.lookbook.intro")}</p>
        </div>
        <div className="lookbook-principles" aria-label={t("pages.lookbook.principlesLabel")}>
          {principles.map((principle) => (
            <article key={principle.label}>
              <span>{principle.label}</span>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
        <LookbookGrid entries={entries} locale={router.locale} />
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<LookbookPageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    entries: getLookbookEntries()
  }
});
