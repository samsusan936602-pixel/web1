import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/Button";
import { getShippingRates } from "@/lib/api/checkout";
import type { ShippingAddress } from "@/lib/contracts/checkout";

const initialAddress: ShippingAddress = {
  firstName: "",
  lastName: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "United States",
  phone: ""
};

export function ShippingAddressForm() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>(initialAddress);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof ShippingAddress, value: string) => {
    setShippingAddress((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");

    const draftId = sessionStorage.getItem("checkoutDraftId") ?? "";
    setIsSubmitting(true);
    const result = await getShippingRates(draftId, shippingAddress);
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    sessionStorage.setItem("checkoutShippingAddress", JSON.stringify(shippingAddress));
    sessionStorage.setItem("checkoutShippingRates", JSON.stringify(result.data));
    sessionStorage.setItem("checkoutShippingMethod", JSON.stringify(result.data[0]));
    await router.push("/checkout/payment", "/en/checkout/payment", { locale: false });
  };

  return (
    <form className="preview-form checkout-form" onSubmit={handleSubmit} noValidate>
      <span className="section-label">{t("checkout.shipping.label")}</span>
      <h1>{t("checkout.shipping.title")}</h1>
      <p className="muted">{t("checkout.shipping.intro")}</p>
      <div className="account-flow-form__grid">
        <CheckoutInput field="firstName" value={shippingAddress.firstName} error={fieldErrors.firstName} onChange={updateField} />
        <CheckoutInput field="lastName" value={shippingAddress.lastName} error={fieldErrors.lastName} onChange={updateField} />
      </div>
      <CheckoutInput field="address1" value={shippingAddress.address1} error={fieldErrors.address1} onChange={updateField} />
      <CheckoutInput field="address2" value={shippingAddress.address2 ?? ""} error={fieldErrors.address2} onChange={updateField} />
      <div className="account-flow-form__grid">
        <CheckoutInput field="city" value={shippingAddress.city} error={fieldErrors.city} onChange={updateField} />
        <CheckoutInput field="state" value={shippingAddress.state} error={fieldErrors.state} onChange={updateField} />
      </div>
      <div className="account-flow-form__grid">
        <CheckoutInput field="postalCode" value={shippingAddress.postalCode} error={fieldErrors.postalCode} onChange={updateField} />
        <CheckoutInput field="country" value={shippingAddress.country} error={fieldErrors.country} onChange={updateField} />
      </div>
      <CheckoutInput field="phone" value={shippingAddress.phone} error={fieldErrors.phone} onChange={updateField} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t("checkout.shipping.loadingRates") : t("checkout.shipping.continue")}
      </Button>
      {message ? <p className="preview-form__message preview-form__message--error">{message}</p> : null}
    </form>
  );
}

function CheckoutInput({
  field,
  value,
  error,
  onChange
}: {
  field: keyof ShippingAddress;
  value: string;
  error?: string;
  onChange: (field: keyof ShippingAddress, value: string) => void;
}) {
  const { t } = useTranslation("common");
  const id = `checkout-${field}`;

  return (
    <div className="preview-form__field">
      <label htmlFor={id}>{t(`checkout.shipping.fields.${field}`)}</label>
      <input
        id={id}
        name={field}
        type={field === "phone" ? "tel" : "text"}
        autoComplete={field}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(field, event.target.value)}
      />
      {error ? <p className="preview-form__error">{error}</p> : null}
    </div>
  );
}
