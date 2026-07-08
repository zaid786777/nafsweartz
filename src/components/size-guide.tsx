import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const ROWS: Array<{ size: string; chest: string; length: string; shoulder: string }> = [
  { size: "S", chest: "50", length: "70", shoulder: "46" },
  { size: "M", chest: "53", length: "72", shoulder: "48" },
  { size: "L", chest: "56", length: "74", shoulder: "50" },
  { size: "XL", chest: "59", length: "76", shoulder: "52" },
];

export function SizeGuide() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-[10px] tracking-luxury uppercase text-muted-foreground hover:text-[var(--gold)] underline underline-offset-4 decoration-[var(--gold)]/30"
      >
        Size Guide
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[95vw] md:max-w-lg bg-background border-[var(--gold)]/20 text-foreground p-6 md:p-8">
          <DialogTitle className="font-display text-2xl md:text-3xl text-[var(--gold)]">
            Size Guide
          </DialogTitle>
          <p className="text-xs text-muted-foreground mt-1">
            Measurements in centimeters. Relaxed fit — size down for a closer look.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-[10px] tracking-luxury uppercase text-[var(--gold)] border-b border-[var(--gold)]/20">
                  <th className="text-left py-2 pr-4 font-normal">Size</th>
                  <th className="text-left py-2 pr-4 font-normal">Chest</th>
                  <th className="text-left py-2 pr-4 font-normal">Length</th>
                  <th className="text-left py-2 font-normal">Shoulder</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.size} className="border-b border-[var(--gold)]/10 last:border-b-0">
                    <td className="py-3 pr-4 font-display text-lg text-[var(--gold)]">{r.size}</td>
                    <td className="py-3 pr-4 tabular-nums">{r.chest} cm</td>
                    <td className="py-3 pr-4 tabular-nums">{r.length} cm</td>
                    <td className="py-3 tabular-nums">{r.shoulder} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[11px] text-muted-foreground leading-relaxed">
            240 GSM · 100% cotton · pre-shrunk. Measurements may vary by ±1 cm.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
