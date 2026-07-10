import Link from "next/link";
import { Search, X } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { useEffect, useMemo, useState } from "react";
import { searchProducts, tText } from "@/lib/catalog";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

type SearchOverlayProps = {
  locale?: string;
  isOpen: boolean;
  onClose: () => void;
};

export function SearchOverlay({ locale, isOpen, onClose }: SearchOverlayProps) {
  const { t } = useTranslation("common");
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query), [query]);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="overlay overlay--search overlay--visible" role="dialog" aria-modal="true" aria-label={t("search.title")}>
      <div className="search-panel">
        <div className="search-panel__header">
          <div>
            <span className="section-label">{t("nav.search")}</span>
            <h2>{t("search.title")}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label={t("search.close")}>
            <X size={18} />
          </button>
        </div>
        <label className="search-field">
          <Search size={19} />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search.placeholder")} />
        </label>
        <div className="search-results">
          {results.length > 0
            ? results.map((product) => (
                <Link className="search-result" href={`/products/${product.slug}`} key={product.id} onClick={onClose}>
                  <span>{tText(product.name, locale)}</span>
                  <small>{tText(product.summary, locale)}</small>
                </Link>
              ))
            : query
              ? <p className="muted">{t("search.empty")}</p>
              : null}
        </div>
      </div>
    </div>
  );
}
