import Head from "next/head";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";

type LayoutProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  mainClassName?: string;
};

export function Layout({
  children,
  title = "ADVANINCH ONE",
  description = "A bright editorial storefront for refined daily objects.",
  mainClassName
}: LayoutProps) {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <main className={mainClassName}>{children}</main>
      <Footer locale={router.locale} />
      <CartDrawer locale={router.locale} />
    </>
  );
}
