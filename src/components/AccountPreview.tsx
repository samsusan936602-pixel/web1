import { Gift, PackageCheck, Sparkles } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { AccountForm } from "./AccountForm";

const benefitIcons = [PackageCheck, Gift, Sparkles];
const benefitKeys = ["account.benefitOrders", "account.benefitGifts", "account.benefitCare"] as const;

export function AccountPreview() {
  const { t } = useTranslation("common");

  return (
    <section className="account-preview">
      <div className="account-preview__intro">
        <span className="section-label">{t("nav.account")}</span>
        <h1>{t("account.title")}</h1>
        <p>{t("account.subtitle")}</p>
      </div>

      <div className="account-preview__grid">
        <div className="account-panel account-panel--form">
          <AccountForm />
        </div>

        <div className="account-panel account-panel--benefits">
          {benefitKeys.map((key, index) => {
            const Icon = benefitIcons[index];

            return (
              <article className="account-benefit" key={key}>
                <Icon size={22} aria-hidden="true" />
                <p>{t(key)}</p>
              </article>
            );
          })}
        </div>

        <aside className="account-panel account-panel--order">
          <span className="section-label">{t("account.mockOrderTitle")}</span>
          <p>{t("account.mockOrderStatus")}</p>
        </aside>
      </div>
    </section>
  );
}
