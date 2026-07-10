import type { ImportWarning } from "@/lib/contracts/product-import";

type ImportWarningListProps = {
  warnings: ImportWarning[];
};

export function ImportWarningList({ warnings }: ImportWarningListProps) {
  if (warnings.length === 0) {
    return <p className="preview-form__message">No import warnings. The draft is ready for copy review.</p>;
  }

  return (
    <ul className="import-warning-list">
      {warnings.map((warning) => (
        <li className={`import-warning-list__item import-warning-list__item--${warning.severity}`} key={`${warning.code}-${warning.field ?? "general"}`}>
          <strong>{warning.code}</strong>
          <span>{warning.message}</span>
          {warning.field ? <small>{warning.field}</small> : null}
        </li>
      ))}
    </ul>
  );
}
