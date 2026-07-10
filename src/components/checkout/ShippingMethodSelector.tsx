import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";
import { formatMoney } from "@/lib/catalog";
import type { ShippingRate } from "@/lib/contracts/checkout";

type ShippingMethodSelectorProps = {
  rates: ShippingRate[];
  selectedRateId: string;
  onSelect: (rate: ShippingRate) => void;
};

export function ShippingMethodSelector({ rates, selectedRateId, onSelect }: ShippingMethodSelectorProps) {
  const { t } = useTranslation("common");
  const router = useRouter();

  if (rates.length === 0) {
    return <p className="preview-form__message preview-form__message--error">{t("checkout.shipping.noRates")}</p>;
  }

  return (
    <fieldset className="shipping-rate-list">
      <legend>{t("checkout.shipping.method")}</legend>
      {rates.map((rate) => (
        <label className="shipping-rate-option" key={rate.id}>
          <input
            type="radio"
            name="shippingMethodId"
            value={rate.id}
            checked={rate.id === selectedRateId}
            onChange={() => onSelect(rate)}
          />
          <span>
            <strong>{rate.label}</strong>
            <small>{rate.carrier} · {rate.estimatedDelivery}</small>
          </span>
          <b>{formatMoney(rate.price, router.locale)}</b>
        </label>
      ))}
    </fieldset>
  );
}
