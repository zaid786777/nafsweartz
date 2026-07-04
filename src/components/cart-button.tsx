import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Open cart"
      className="fixed top-5 right-5 z-40 group flex h-12 w-12 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-background/70 backdrop-blur-md transition hover:border-[var(--gold)] hover:bg-background"
    >
      <ShoppingBag className="h-5 w-5 text-[var(--gold)]" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--gold)] px-1 text-[10px] font-medium text-background">
          {count}
        </span>
      )}
    </button>
  );
}
