import { useState } from "react";
import { useCart, type Product, type Size } from "@/lib/cart-store";

const SIZES: Size[] = ["S", "M", "L", "XL"];

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [shake, setShake] = useState(false);

  const handleAdd = () => {
    if (!size) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    add(product, size);
  };

  return (
    <article className="group flex flex-col">
      {/* Product image */}
      <div className="relative aspect-[4/5] bg-[var(--card)] border border-[var(--gold)]/15 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--gold)]/50">
            <span className="font-display text-6xl">{product.arabic ?? "نَفْس"}</span>
            <span className="text-[10px] tracking-luxury uppercase">Image {String(index + 1).padStart(2, "0")}</span>
          </div>
        )}
        <div className="absolute top-3 left-3 text-[10px] tracking-luxury uppercase text-[var(--gold)]/80 mix-blend-difference">
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      <div className="pt-5 pb-2 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{product.tagline}</p>
        </div>
        <span className="font-display text-2xl text-[var(--gold)] whitespace-nowrap">
          ${product.price.toFixed(0)}
        </span>
      </div>

      <div className={`mt-4 flex gap-1.5 transition ${shake ? "animate-pulse" : ""}`}>
        {SIZES.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`h-9 flex-1 text-xs tracking-luxury uppercase border transition ${
              size === s
                ? "border-[var(--gold)] bg-[var(--gold)] text-background"
                : "border-[var(--gold)]/25 text-foreground hover:border-[var(--gold)]/70"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="mt-3 h-11 border border-[var(--gold)]/40 text-[var(--gold)] text-[11px] tracking-luxury uppercase transition hover:bg-[var(--gold)] hover:text-background"
      >
        {size ? `Add — Size ${size}` : "Select Size"}
      </button>
    </article>
  );
}
