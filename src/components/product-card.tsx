import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SizeGuide } from "@/components/size-guide";
import { useCart, type Product, type Size } from "@/lib/cart-store";

const SIZES: Size[] = ["S", "M", "L", "XL"];

function Placeholder({ product, label, src }: { product: Product; label: string; src?: string }) {
  if (src) {
    return (
      <div className="relative w-full h-full bg-[var(--card)] border border-[var(--gold)]/15 overflow-hidden">
        <img src={src} alt={`${product.name} — ${label}`} className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div className="relative w-full h-full bg-[var(--card)] border border-[var(--gold)]/15 flex flex-col items-center justify-center gap-3 text-[var(--gold)]/50">
      <span className="font-display text-6xl md:text-7xl">{product.arabic ?? "نَفْس"}</span>
      <span className="text-[10px] tracking-luxury uppercase">{label}</span>
    </div>
  );
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [shake, setShake] = useState(false);
  const [open, setOpen] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!size) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    add(product, size);
  };

  return (
    <>
      <article className="group flex flex-col">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative aspect-[4/5] overflow-hidden text-left"
          aria-label={`View ${product.name} details`}
        >
          <Placeholder product={product} label={`Image ${String(index + 1).padStart(2, "0")}`} src={product.front ?? product.image} />
          <div className="absolute top-3 left-3 text-[10px] tracking-luxury uppercase text-[var(--gold)]/80">
            {String(index + 1).padStart(2, "0")}
          </div>
          {/* Mobile: always-visible tap hint. Desktop: reveals on hover. */}
          <div className="absolute top-3 right-3 md:hidden flex items-center gap-1.5 text-[9px] tracking-luxury uppercase text-[var(--gold)] bg-background/80 backdrop-blur-sm px-2 py-1 border border-[var(--gold)]/40 animate-pulse">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11V6a2 2 0 0 1 4 0v6" />
              <path d="M9 11H7a2 2 0 0 0-2 2v2a7 7 0 0 0 14 0v-4a2 2 0 0 0-4 0" />
            </svg>
            Tap
          </div>
          <div className="absolute inset-0 hidden md:flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition">
            <span className="text-[10px] tracking-luxury uppercase text-[var(--gold)] bg-background/70 px-3 py-1.5 border border-[var(--gold)]/30">
              View Front & Back
            </span>
          </div>
        </button>

        <div className="pt-5 pb-2 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{product.tagline}</p>
          </div>
          <span className="font-display text-2xl text-[var(--gold)] whitespace-nowrap">
            ${product.price.toFixed(0)}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[10px] tracking-luxury uppercase text-muted-foreground">Select Size</span>
          <SizeGuide />
        </div>

        <div className={`mt-2 flex gap-1.5 transition ${shake ? "animate-pulse" : ""}`}>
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[95vw] md:max-w-4xl max-h-[90vh] overflow-y-auto p-4 md:p-6 bg-background border-[var(--gold)]/20 text-foreground">
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-0">
            <div className="aspect-[4/5]">
              <Placeholder product={product} label="Front View" src={product.front} />
            </div>
            <div className="aspect-[4/5]">
              <Placeholder product={product} label="Back View" src={product.back} />
            </div>
          </div>
          <div className="pt-4 border-t border-[var(--gold)]/15 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-luxury uppercase text-[var(--gold)] mb-1">
                {String(index + 1).padStart(2, "0")} — NAFS Collection
              </p>
              <h3 className="font-display text-3xl">{product.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{product.tagline}</p>
            </div>
            <span className="font-display text-3xl text-[var(--gold)]">${product.price.toFixed(0)}</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
