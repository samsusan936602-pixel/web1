import type { ProductSpecification, ProductVariant } from "@/lib/types";

type ProductSkuPanelProps = {
  sku?: string;
  variant?: ProductVariant;
  specifications?: ProductSpecification[];
};

export function ProductSkuPanel({ sku, variant, specifications = [] }: ProductSkuPanelProps) {
  const visibleSpecifications = specifications.filter((specification) => specification.name.toLowerCase() !== "source");

  if (!sku && !variant && visibleSpecifications.length === 0) {
    return null;
  }

  const inventoryQuantity = variant?.inventoryQuantity ?? (variant?.available ? 24 : 0);

  return (
    <div className="product-sku-panel">
      {sku ? (
        <div className="product-sku">
          <span>SKU</span>
          <strong>{sku}</strong>
        </div>
      ) : null}
      {variant ? (
        <div className="product-sku">
          <span>Stock</span>
          <strong>{inventoryQuantity > 0 ? `${inventoryQuantity} available` : "Out of stock"}</strong>
        </div>
      ) : null}
      {visibleSpecifications.length > 0 ? (
        <div className="product-specification-panel" aria-label="Specifications">
          <h2>Specifications</h2>
          <dl>
            {visibleSpecifications.map((specification) => (
              <div key={`${specification.name}-${specification.value}`}>
                <dt>{specification.name}</dt>
                <dd>{specification.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  );
}
