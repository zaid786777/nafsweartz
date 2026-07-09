import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Size = "S" | "M" | "L" | "XL";

export type Product = {
  id: string;
  name: string;
  arabic?: string;
  price: number;
  tagline: string;
  image?: string;
  front?: string;
  back?: string;
};

export type CartItem = {
  id: string;
  product: Product;
  size: Size;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (p: Product, size: Size) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (o: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartCtx>(() => {
    const add = (p: Product, size: Size) => {
      setItems((prev) => {
        const key = `${p.id}-${size}`;
        const existing = prev.find((i) => i.id === key);
        if (existing) {
          return prev.map((i) => (i.id === key ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { id: key, product: p, size, qty: 1 }];
      });
      setOpen(true);
    };
    const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
    const setQty = (id: string, qty: number) =>
      setItems((prev) =>
        qty <= 0
          ? prev.filter((i) => i.id !== id)
          : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
      );
    const clear = () => setItems([]);
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    return { items, count, total, add, remove, setQty, clear, open, setOpen };
  }, [items, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

// Change this to your real WhatsApp link or Instagram DM handle.
export const CONTACT_LINK = "https://wa.me/255000000000";
export const INSTAGRAM_HANDLE = "nafsofficial._2026";
export const INSTAGRAM_DM_LINK = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
export const BRAND_NAME = "nafs";

export function buildOrderMessage(items: CartItem[], total: number) {
  const lines = items.map(
    (i) => `${i.qty}x ${i.product.name} (Size ${i.size}) — $${(i.qty * i.product.price).toFixed(2)}`,
  );
  return `Hi NAFS team, I want to pre-order:\n${lines.join("\n")}\n\nTotal: $${total.toFixed(2)}`;
}
