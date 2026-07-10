import Link from "next/link";
import type { ReactNode } from "react";
import { Layout } from "@/components/Layout";

type AdminShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

const adminLinks = [
  { href: "/admin/import-products", label: "Import preview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/import-history", label: "Import history" }
];

export function AdminShell({ title, description, children }: AdminShellProps) {
  return (
    <Layout title={`${title} | Verdant Admin`} description={description} mainClassName="admin-page">
      <section className="content-page">
        <div className="content-page__hero">
          <span className="section-label">Internal admin</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className="content-page__note">Mock protected until staff authentication and catalog permissions are connected.</p>
        </div>
        <nav className="admin-nav" aria-label="Admin sections">
          {adminLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        {children}
      </section>
    </Layout>
  );
}
