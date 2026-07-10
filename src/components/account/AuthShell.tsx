import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslation } from "next-i18next/pages";
import { Layout } from "@/components/Layout";

type AuthShellProps = {
  title: string;
  intro: string;
  children: ReactNode;
  aside?: ReactNode;
};

export function AuthShell({ title, intro, children, aside }: AuthShellProps) {
  const { t } = useTranslation("common");

  return (
    <Layout title={`${title} | ${t("brand")}`} description={intro} mainClassName="account-page">
      <section className="account-auth">
        <div className="account-auth__intro">
          <Link className="section-label" href="/account">
            {t("nav.account")}
          </Link>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <div className="account-auth__grid">
          <div className="account-auth__panel">{children}</div>
          <aside className="account-auth__aside">{aside ?? <p>{t("account.auth.defaultAside")}</p>}</aside>
        </div>
      </section>
    </Layout>
  );
}
