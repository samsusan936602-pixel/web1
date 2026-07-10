import { CreditCard, WalletCards } from "lucide-react";
import { useTranslation } from "next-i18next/pages";

export function PaymentMethodPreview() {
  const { t } = useTranslation("common");
  const methods = t("checkout.payment.methods", { returnObjects: true }) as string[];

  return (
    <section className="payment-preview" aria-label={t("checkout.payment.title")}>
      <div>
        <CreditCard size={22} />
        <h2>{t("checkout.payment.title")}</h2>
      </div>
      <p>{t("checkout.payment.intro")}</p>
      <div className="payment-preview__badges">
        {methods.map((method) => (
          <span key={method}><WalletCards size={15} />{method}</span>
        ))}
      </div>
    </section>
  );
}
