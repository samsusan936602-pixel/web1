import { useTranslation } from "next-i18next/pages";

type PurchaseDisclosureProps = {
  className?: string;
  compact?: boolean;
  includeSafety?: boolean;
};

export function PurchaseDisclosure({ className = "", compact = false, includeSafety = false }: PurchaseDisclosureProps) {
  const { t } = useTranslation("common");
  const items = t("commerce.purchaseDisclosure.items", { returnObjects: true }) as string[];

  return (
    <aside className={`purchase-disclosure ${compact ? "purchase-disclosure--compact" : ""} ${className}`.trim()}>
      <strong>{t("commerce.purchaseDisclosure.title")}</strong>
      <p>{t("commerce.purchaseDisclosure.body")}</p>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {includeSafety ? <p className="purchase-disclosure__safety">{t("commerce.purchaseDisclosure.safety")}</p> : null}
    </aside>
  );
}
