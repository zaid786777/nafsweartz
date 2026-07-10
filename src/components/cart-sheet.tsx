import { useState } from "react";
import { toast } from "sonner";
import { Minus, Plus, X, MessageCircle, Instagram, Check, Copy } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart, buildOrderMessage, CONTACT_LINK, INSTAGRAM_DM_LINK, INSTAGRAM_HANDLE } from "@/lib/cart-store";

export function CartSheet() {
  const { items, total, open, setOpen, setQty, remove } = useCart();
  const [copied, setCopied] = useState(false);

  const handleWhatsApp = () => {
    if (items.length === 0) return;
    const msg = buildOrderMessage(items, total);
    const url = `${CONTACT_LINK}${CONTACT_LINK.includes("?") ? "&" : "?"}text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleInstagram = async () => {
    if (items.length === 0) return;
    const msg = buildOrderMessage(items, total);
    let copiedOk = false;
    try {
      await navigator.clipboard.writeText(msg);
      copiedOk = true;
    } catch {
      // Clipboard may be blocked (older browsers / insecure context).
    }
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      toast.success("Order details copied to clipboard!", {
        description: `Paste it into our DMs @${INSTAGRAM_HANDLE} to complete your order.`,
        duration: 4000,
      });
    } else {
      toast.error("Couldn't auto-copy your order", {
        description: "Please copy it manually from the cart and paste into our DMs.",
        duration: 4000,
      });
    }
    setTimeout(() => {
      window.open(INSTAGRAM_DM_LINK, "_blank", "noopener,noreferrer");
    }, 1000);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col bg-background border-l border-[var(--gold)]/20 text-foreground"
      >
        <SheetHeader className="border-b border-[var(--gold)]/15 pb-4">
          <SheetTitle className="font-display text-3xl tracking-wide text-[var(--gold)]">
            Your Bag
          </SheetTitle>
          <p className="text-xs tracking-luxury uppercase text-muted-foreground">
            {items.length === 0 ? "Empty" : `${items.length} item${items.length > 1 ? "s" : ""}`}
          </p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {items.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-16">
              Your bag is quiet.
              <br />
              Add a piece to begin.
            </div>
          )}

          {items.map((item) => (
            <div key={item.id} className="flex gap-4 pb-6 border-b border-[var(--gold)]/10 last:border-0">
              <div className="h-24 w-20 flex-shrink-0 bg-[var(--card)] border border-[var(--gold)]/15 flex items-center justify-center">
                <span className="font-display text-2xl text-[var(--gold)]/60">nafs</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg leading-tight">{item.product.name}</h4>
                    <p className="text-[11px] tracking-luxury uppercase text-muted-foreground mt-1">
                      Size {item.size}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(item.id)}
                    aria-label="Remove"
                    className="text-muted-foreground hover:text-[var(--gold)] transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center border border-[var(--gold)]/25">
                    <button
                      onClick={() => setQty(item.id, item.qty - 1)}
                      className="h-7 w-7 flex items-center justify-center hover:text-[var(--gold)]"
                      aria-label="Decrease"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => setQty(item.id, item.qty + 1)}
                      className="h-7 w-7 flex items-center justify-center hover:text-[var(--gold)]"
                      aria-label="Increase"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <span className="font-display text-lg text-[var(--gold)]">
                    ${(item.product.price * item.qty).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--gold)]/20 pt-5 space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs tracking-luxury uppercase text-muted-foreground">Total</span>
            <span className="font-display text-3xl text-[var(--gold)]">${total.toFixed(2)}</span>
          </div>
          <button
            onClick={handleWhatsApp}
            disabled={items.length === 0}
            className="w-full flex items-center justify-center gap-3 bg-[var(--gold)] text-background py-4 text-xs tracking-luxury uppercase font-medium transition hover:bg-[var(--gold-soft)] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            Checkout via WhatsApp
          </button>
          <button
            onClick={handleInstagram}
            disabled={items.length === 0}
            className="w-full flex items-center justify-center gap-3 border border-[var(--gold)]/40 text-[var(--gold)] py-4 text-xs tracking-luxury uppercase font-medium transition hover:bg-[var(--gold)]/10 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.75} />
                Copied — Paste in DM
              </>
            ) : (
              <>
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
                Checkout via Instagram DM
              </>
            )}
          </button>
          <p className="text-[10px] text-center text-muted-foreground tracking-wide flex items-center justify-center gap-1.5">
            <Copy className="h-2.5 w-2.5" />
            Instagram: order copied to clipboard, opens @{INSTAGRAM_HANDLE}
          </p>
          <p className="text-[10px] text-center text-muted-foreground tracking-wide">
            No cards. Direct message. Handled personally.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
