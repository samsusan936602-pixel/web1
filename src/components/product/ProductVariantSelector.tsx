import type { ProductOption } from "@/lib/types";

type ProductVariantSelectorProps = {
  options: ProductOption[];
  selectedOptions: Record<string, string>;
  onChange: (name: string, value: string) => void;
};

export function ProductVariantSelector({ options, selectedOptions, onChange }: ProductVariantSelectorProps) {
  if (options.length === 0) {
    return null;
  }

  return (
    <div className="product-option-panel">
      {options.map((option) => (
        <fieldset className="product-option-group" key={option.name}>
          <legend>{option.name}</legend>
          <div className="product-option-values">
            {option.values.map((value) => (
              <button
                className={selectedOptions[option.name] === value ? "product-option product-option--selected" : "product-option"}
                type="button"
                key={value}
                aria-pressed={selectedOptions[option.name] === value}
                onClick={() => onChange(option.name, value)}
              >
                {value}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
