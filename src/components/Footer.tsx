import Link from "next/link";
import { ArrowRight, CreditCard } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { FormEvent } from "react";
import { useState } from "react";
import { subscribeNewsletter } from "@/lib/api/newsletter";

type FooterLink = {
  label: string;
  href: string;
};

type PaymentBadge = {
  label: string;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

const preferredHelpLinks = new Set([
  "/faq",
  "/track",
  "/contact-us",
  "/shipping-policy",
  "/returns-refunds",
  "/care-guide"
]);

const preferredAboutLinks = new Set([
  "/about",
  "/reviews",
  "/materials",
  "/lookbook",
  "/privacy-policy",
  "/terms",
  "/your-privacy-choices"
]);

function keepPreferredLinks(links: FooterLink[], preferredHrefs: Set<string>) {
  return links.filter((link) => preferredHrefs.has(link.href));
}

export function Footer({ locale: _locale }: { locale?: string }) {
  const { t } = useTranslation("common");
  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterError, setNewsletterError] = useState(false);
  const [newsletterConfirmHref, setNewsletterConfirmHref] = useState("");
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);
  const shopLinks = t("footer.shopLinks", { returnObjects: true }) as FooterLink[];
  const helpLinks = keepPreferredLinks(t("footer.helpLinks", { returnObjects: true }) as FooterLink[], preferredHelpLinks);
  const aboutLinks = keepPreferredLinks(t("footer.aboutLinks", { returnObjects: true }) as FooterLink[], preferredAboutLinks);
  const paymentBadges = t("footer.paymentBadges", { returnObjects: true }) as PaymentBadge[];
  const trustHighlights = [t("commerce.freeShipping"), t("commerce.returns")];
  const columns: FooterColumn[] = [
    { title: t("footer.shop"), links: shopLinks },
    { title: t("footer.support"), links: helpLinks },
    { title: t("footer.info"), links: aboutLinks }
  ];

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterConfirmHref("");

    if (!email.trim()) {
      setNewsletterError(true);
      setNewsletterMessage(t("footer.newsletterError"));
      return;
    }

    setIsNewsletterSubmitting(true);
    // Future backend should keep this adapter shape when replacing the mock email subscription endpoint.
    const result = await subscribeNewsletter({
      email,
      source: "footer",
      acceptsMarketing: true
    });
    setIsNewsletterSubmitting(false);

    if (!result.ok) {
      setNewsletterError(true);
      setNewsletterMessage(result.error.message);
      return;
    }

    setNewsletterError(false);
    setNewsletterMessage(t("footer.newsletterSuccess"));
    setNewsletterConfirmHref(result.data.confirmationUrl);
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand--footer" href="/">
            <span aria-hidden="true" />
            {t("brand")}
          </Link>
          <h2>{t("footer.statement")}</h2>
          <p>{t("footer.description")}</p>
        </div>

        <div className="footer-newsletter">
          <h3>{t("footer.newsletterTitle")}</h3>
          <p>{t("footer.newsletterBody")}</p>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
            <label>
              <span className="visually-hidden">{t("footer.email")}</span>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                placeholder={t("footer.email")}
                value={email}
                aria-invalid={newsletterError}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <button type="submit" aria-label={t("footer.join")} disabled={isNewsletterSubmitting}>
              <ArrowRight size={18} />
            </button>
          </form>
          {newsletterMessage ? (
            <p className={`newsletter-message ${newsletterError ? "newsletter-message--error" : ""}`} role="status">
              {newsletterMessage}
              {newsletterConfirmHref ? (
                <>
                  {" "}
                  <Link href={newsletterConfirmHref}>{t("footer.confirmNewsletter")}</Link>
                </>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>

      <div className="footer-directory">
        <div className="footer-links">
          {columns.map((column) => (
            <details className="footer-link-group" key={column.title} open>
              <summary>{column.title}</summary>
              <div>
                {column.links.map((link) => (
                  <Link href={link.href} key={`${column.title}-${link.href}`}>
                    {link.label}
                  </Link>
                ))}
                {column.title === t("footer.support") ? (
                  <a className="footer-contact-link" href={`mailto:${t("footer.supportEmail")}`}>
                    {t("footer.supportEmail")}
                  </a>
                ) : null}
              </div>
            </details>
          ))}
        </div>

        <aside className="footer-trust" aria-label={t("footer.paymentLabel")}>
          <ul className="footer-trust-list" aria-label={t("footer.approval")}>
            {trustHighlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
          <div className="footer-badge-group">
            <span>{t("footer.paymentLabel")}</span>
            <div>
              {paymentBadges.map((badge) => (
                <span className="footer-badge" key={badge.label}>
                  <CreditCard size={15} aria-hidden="true" />
                  {badge.label}
                </span>
              ))}
            </div>
          </div>
          <div className="footer-legal-entity">
            <p className="footer-rights">{t("footer.copyright")}</p>
            <p>{t("footer.legalEntity")}</p>
            <p>
              <strong>{t("footer.customerSupportLabel")}</strong>{" "}
              <a href={`mailto:${t("footer.supportEmail")}`}>{t("footer.supportEmail")}</a>
            </p>
            <p>
              <strong>{t("footer.businessHoursLabel")}</strong> {t("footer.businessHours")}
            </p>
            <p>{t("footer.billingDescriptor")}</p>
          </div>
        </aside>
      </div>
    </footer>
  );
}
