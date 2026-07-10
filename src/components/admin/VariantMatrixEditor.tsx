import type { ImportedProductDraft } from "@/lib/contracts/product-import";

type VariantMatrixEditorProps = {
  variants: ImportedProductDraft["variants"];
  onChange: (variants: ImportedProductDraft["variants"]) => void;
};

export function VariantMatrixEditor({ variants, onChange }: VariantMatrixEditorProps) {
  const updateVariant = (index: number, field: "sku" | "price" | "inventoryQuantity", value: string) => {
    onChange(
      variants.map((variant, variantIndex) =>
        variantIndex === index
          ? {
              ...variant,
              [field]: field === "sku" ? value : Number(value)
            }
          : variant
      )
    );
  };

  return (
    <div className="variant-matrix-editor">
      <h3>Variant matrix</h3>
      <div className="variant-matrix-editor__grid">
        {variants.map((variant, index) => (
          <article key={`${variant.sku}-${index}`}>
            <label>
              SKU
              <input name={`variant-${index}-sku`} value={variant.sku} onChange={(event) => updateVariant(index, "sku", event.target.value)} />
            </label>
            <label>
              Price
              <input name={`variant-${index}-price`} type="number" min="0" value={variant.price} onChange={(event) => updateVariant(index, "price", event.target.value)} />
            </label>
            <label>
              Inventory
              <input
                name={`variant-${index}-inventoryQuantity`}
                type="number"
                min="0"
                value={variant.inventoryQuantity}
                onChange={(event) => updateVariant(index, "inventoryQuantity", event.target.value)}
              />
            </label>
            <p>{Object.entries(variant.optionValues).map(([name, value]) => `${name}: ${value}`).join(" · ") || "Default option"}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
