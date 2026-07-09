import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";

// Fixed global target — pre-orders open 2 days from launch.
// Update this ISO string to shift the countdown.
const TARGET_ISO = "2026-07-12T12:00:00Z";
const TARGET_MS = new Date(TARGET_ISO).getTime();

function useCountdown(target: number) {
  // Start at target so SSR and first client render match (diff = 0),
  // then tick once mounted to avoid a hydration mismatch.
  const [now, setNow] = useState(target);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, done: diff === 0 && now !== target };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[52px]">
      <span className="font-display text-2xl md:text-3xl text-[var(--gold)] tabular-nums leading-none">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-[9px] tracking-luxury uppercase text-muted-foreground mt-1">
        {label}
      </span>
    </div>
  );
}

export function PreorderBanner() {
  const { days, hours, minutes, seconds, done } = useCountdown(TARGET_MS);

  return (
    <div className="border-b border-[var(--gold)]/25 bg-[var(--card)]">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col items-center gap-4 text-center">
        <p className="text-[11px] tracking-luxury uppercase text-[var(--gold)]">
          ✦ Showcase Only — Not Yet Available ✦
        </p>
        <p className="text-sm md:text-base text-foreground/90 max-w-2xl leading-relaxed">
          We are not selling right now. This site exists to showcase our upcoming designs.
          Pre-orders open in:
        </p>

        {done ? (
          <p className="font-display text-2xl text-[var(--gold)]">
            Pre-orders are opening — stay tuned.
          </p>
        ) : (
          <div className="flex items-center gap-3 md:gap-5">
            <Unit value={days} label="Days" />
            <span className="text-[var(--gold)]/50 font-display text-2xl">:</span>
            <Unit value={hours} label="Hours" />
            <span className="text-[var(--gold)]/50 font-display text-2xl">:</span>
            <Unit value={minutes} label="Min" />
            <span className="text-[var(--gold)]/50 font-display text-2xl">:</span>
            <Unit value={seconds} label="Sec" />
          </div>
        )}

        <div className="flex items-start gap-2 mt-1 max-w-xl text-left md:text-center md:items-center md:justify-center">
          <AlertTriangle className="h-3.5 w-3.5 text-[var(--gold)] mt-0.5 md:mt-0 flex-shrink-0" strokeWidth={2} />
          <p className="text-[10px] md:text-[11px] tracking-wide uppercase text-muted-foreground">
            Please do not hit checkout — this site is still incomplete. No orders will be processed.
          </p>
        </div>

        <div className="mt-2 inline-block bg-[var(--gold)]/10 border border-[var(--gold)]/30 px-4 py-2">
          <p className="text-xs md:text-sm text-[var(--gold-soft)] tracking-wide">
            Support us throughout our journey so we can keep creating new designs.
          </p>
        </div>
      </div>
    </div>
  );
}
