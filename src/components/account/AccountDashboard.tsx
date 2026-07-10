import Link from "next/link";
import { Heart, Home, LifeBuoy, PackageCheck } from "lucide-react";
import { useTranslation } from "next-i18next/pages";

const dashboardItems = [
  { key: "orders", icon: PackageCheck, href: "/account/orders" },
  { key: "addresses", icon: Home, href: "/account/addresses" },
  { key: "wishlist", icon: Heart, href: "/account/wishlist" },
  { key: "support", icon: LifeBuoy, href: "/contact-support" }
] as const;

const dashboardCopyKeys = [
  "account.dashboard.orders",
  "account.dashboard.addresses",
  "account.dashboard.wishlist",
  "account.dashboard.support"
] as const;

export function AccountDashboard() {
  const { t } = useTranslation("common");

  return (
    <section className="account-dashboard">
      <div className="account-dashboard__hero">
        <span className="section-label">{t("account.dashboard.label")}</span>
        <h1>{t("account.dashboard.title")}</h1>
        <p>{t("account.dashboard.intro")}</p>
      </div>
      <div className="account-dashboard__grid">
        <span className="visually-hidden">{dashboardCopyKeys.join(" ")}</span>
        {dashboardItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link className="account-dashboard-card" href={item.href} key={item.key}>
              <Icon size={24} aria-hidden="true" />
              <h2>{t(`account.dashboard.${item.key}.title`)}</h2>
              <p>{t(`account.dashboard.${item.key}.body`)}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
