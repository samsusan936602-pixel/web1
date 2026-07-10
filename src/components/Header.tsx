import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { useEffect, useRef, useState } from "react";
import { getCategories, tText } from "@/lib/catalog";
import { useCart } from "@/context/CartContext";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { SearchOverlay } from "./SearchOverlay";

export function Header() {
  const { t } = useTranslation("common");
  const router = useRouter();
  const locale = router.locale;
  const { items, openCart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBagBumped, setIsBagBumped] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousItemCountRef = useRef(0);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  useBodyScrollLock(isMenuOpen);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (previousItemCountRef.current !== itemCount && itemCount > 0) {
      setIsBagBumped(true);
      const timeout = setTimeout(() => setIsBagBumped(false), 420);
      previousItemCountRef.current = itemCount;
      return () => clearTimeout(timeout);
    }

    previousItemCountRef.current = itemCount;
  }, [itemCount]);

  const handleSearchClose = () => {
    setIsSearchOpen(false);
    searchButtonRef.current?.focus();
  };

  return (
    <>
      <header className="site-header">
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={t("nav.menu")}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
        <Link className="brand" href="/">
          <span aria-hidden="true" />
          {t("brand")}
        </Link>
        <nav className="primary-nav" aria-label={t("nav.primaryNavigation")}>
          <a href="/en">{t("nav.shop")}</a>
          {getCategories().slice(0, 3).map((category) => (
            <a href={`/en/collections/${category.slug}`} key={category.id}>
              {tText(category.name, locale)}
            </a>
          ))}
          <Link href="/materials">{t("nav.materials")}</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-link" href="/account" as="/en/account" locale={false}>
            {t("nav.account")}
          </Link>
          <button ref={searchButtonRef} className="icon-button" type="button" onClick={() => setIsSearchOpen(true)} aria-label={t("nav.search")}>
            <Search size={18} />
          </button>
          <button className={`bag-button ${isBagBumped ? "bag-button--bump" : ""}`} type="button" onClick={openCart} aria-label={t("nav.bag")}>
            <ShoppingBag size={18} />
            <span>{itemCount}</span>
          </button>
        </div>
        <nav id="mobile-nav" className={`mobile-nav ${isMenuOpen ? "mobile-nav--open" : ""}`} aria-label={t("nav.primaryNavigation")}>
          <a href="/en">{t("nav.shop")}</a>
          {getCategories().map((category) => (
            <a href={`/en/collections/${category.slug}`} key={category.id}>
              {tText(category.name, locale)}
            </a>
          ))}
          <Link href="/account" as="/en/account" locale={false}>
            {t("nav.account")}
          </Link>
          <Link href="/materials">{t("nav.materials")}</Link>
          <Link href="/lookbook">{t("nav.lookbook")}</Link>
        </nav>
      </header>
      {isMenuOpen ? (
        <button
          className="mobile-nav-overlay"
          type="button"
          aria-label={t("accessibility.closeMenu", { defaultValue: "Close menu" })}
          onClick={() => setIsMenuOpen(false)}
        />
      ) : null}
      <SearchOverlay locale={locale} isOpen={isSearchOpen} onClose={handleSearchClose} />
    </>
  );
}
