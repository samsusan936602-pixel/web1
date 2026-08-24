import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createCartQuote } from "@/lib/catalog";
import type { CartItem, CartQuote } from "@/lib/types";

type AddToCartPayload = {
  productId: string;
  variantId?: string;
  sku?: string;
  selectedOptions?: Record<string, string>;
  unitPrice?: CartItem["unitPrice"];
  image?: string;
  quantity?: number;
};

type CartContextValue = {
  items: CartItem[];
  quote: CartQuote;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (payload: AddToCartPayload | string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const cartStorageKey = "advaninch-one-cart-lines";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasLoadedStoredCart, setHasLoadedStoredCart] = useState(false);

  const quote = useMemo(() => createCartQuote(items), [items]);

  useEffect(() => {
    try {
      const storedItems = JSON.parse(window.localStorage.getItem(cartStorageKey) ?? "[]") as CartItem[];

      if (Array.isArray(storedItems)) {
        setItems(
          storedItems.filter((item) => typeof item.productId === "string" && Number.isFinite(item.quantity) && item.quantity > 0)
        );
      }
    } catch {
      setItems([]);
    } finally {
      setHasLoadedStoredCart(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedStoredCart) {
      return;
    }

    window.localStorage.setItem(cartStorageKey, JSON.stringify(items));
  }, [hasLoadedStoredCart, items]);

  const addItem = useCallback((payload: AddToCartPayload | string) => {
    const line: CartItem =
      typeof payload === "string"
        ? { productId: payload, quantity: 1 }
        : {
            ...payload,
            quantity: payload.quantity ?? 1
          };

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.productId === line.productId && (item.variantId ?? item.sku ?? "") === (line.variantId ?? line.sku ?? "")
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.productId === line.productId && (item.variantId ?? item.sku ?? "") === (line.variantId ?? line.sku ?? "")
            ? { ...item, quantity: item.quantity + line.quantity }
            : item
        );
      }

      return [...currentItems, line];
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((currentItems) => currentItems.filter((item) => item.productId !== productId));
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      items,
      quote,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart
    }),
    [addItem, clearCart, isOpen, items, quote, removeItem, updateQuantity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
