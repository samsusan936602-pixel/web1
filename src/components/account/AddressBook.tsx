import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { getCustomerAddresses, saveCustomerAddress } from "@/lib/api/customer";
import type { CustomerAddress } from "@/lib/contracts/customer";

type AddressBookProps = {
  initialAddresses: CustomerAddress[];
};

const emptyAddress: CustomerAddress = {
  id: "addr-new",
  name: "New address",
  firstName: "",
  lastName: "",
  address1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "United States",
  isDefault: false
};

export function AddressBook({ initialAddresses }: AddressBookProps) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [draft, setDraft] = useState<CustomerAddress>(emptyAddress);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    getCustomerAddresses().then((result) => {
      if (result.ok) setAddresses(result.data);
    });
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    for (const field of ["firstName", "lastName", "address1", "city", "postalCode"] as const) {
      if (!draft[field]?.trim()) nextErrors[field] = "Required";
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setIsSubmitting(true);
    const result = await saveCustomerAddress({ ...draft, id: draft.id === "addr-new" ? `addr-${Date.now()}` : draft.id });
    setIsSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.error.fieldErrors ?? {});
      setMessage(result.error.message);
      return;
    }

    setAddresses((current) => [result.data, ...current.filter((address) => address.id !== result.data.id)]);
    setMessage("Address saved.");
  };

  return (
    <div className="support-form-layout">
      <form className="preview-form" onSubmit={handleSubmit} noValidate>
        <p className="preview-form__notice">Backend handoff: address add/edit/default actions submit through the customer adapter.</p>
        <div className="review-form__grid">
          {(["firstName", "lastName", "address1", "city", "state", "postalCode"] as const).map((field) => (
            <div className="preview-form__field" key={field}>
              <label htmlFor={field}>{field}</label>
              <input
                id={field}
                name={field}
                value={draft[field] ?? ""}
                aria-invalid={Boolean(fieldErrors[field])}
                onChange={(event) => setDraft({ ...draft, [field]: event.target.value })}
              />
              {fieldErrors[field] ? <p className="preview-form__error">{fieldErrors[field]}</p> : null}
            </div>
          ))}
        </div>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save address"}</Button>
        {message ? <p className="preview-form__message">{message}</p> : null}
      </form>
      <div className="content-page__sections content-page__sections--stacked">
        {addresses.map((address) => (
          <article key={address.id}>
            <h2>{address.name}</h2>
            <p>{address.firstName} {address.lastName}</p>
            <p>{address.address1}, {address.city}, {address.state} {address.postalCode}</p>
            <p>{address.isDefault ? "Default address" : "Saved address"}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
