import { createFileRoute } from "@tanstack/react-router";
import { CartButton } from "@/components/cart-button";
import { CartSheet } from "@/components/cart-sheet";
import { ProductCard } from "@/components/product-card";
import { PreorderBanner } from "@/components/preorder-banner";
import { FaqSection } from "@/components/faq-section";
import { CONTACT_LINK, type Product } from "@/lib/cart-store";
import maskFront from "@/assets/the_mask_front.jpg.asset.json";
import maskBack from "@/assets/the_mask_back.jpg.asset.json";
import journeyFront from "@/assets/journey_v1_front.jpg.asset.json";
import journeyBack from "@/assets/journey_v1_back.jpg.asset.json";
import journeyV2Front from "@/assets/the_journey_within_v2_front.jpg.asset.json";
import journeyV2Back from "@/assets/the_journey_within_v2_back.jpg.asset.json";
import rootedFront from "@/assets/rooted_front.jpg.asset.json";
import rootedBack from "@/assets/rooted_back.jpg.asset.json";
import tzFront from "@/assets/tz_front.jpg.asset.json";
import tzBack from "@/assets/tz_back.jpg.asset.json";
import beyondFront from "@/assets/beyond_the_distraction_front.jpg.asset.json";
import beyondBack from "@/assets/beyond_the_distraction_back.jpg.asset.json";
import reminderFront from "@/assets/the_reminder_front.jpg.asset.json";
import reminderBack from "@/assets/the_reminder_back.jpg.asset.json";
import coverFront from "@/assets/cover_your_nafs_front.jpg.asset.json";
import coverBack from "@/assets/cover_your_nafs_back.jpg.asset.json";
import soulFront from "@/assets/soul_over_hype_front.jpg.asset.json";
import soulBack from "@/assets/soul_over_hype_back.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NAFS — Refine Your Soul. Elevate Your Purpose." },
      {
        name: "description",
        content:
          "NAFS is a premium clothing brand rooted in faith and purpose. Minimal, timeless, meaningful pieces made to remind.",
      },
      { property: "og:title", content: "NAFS — Refine Your Soul" },
      { property: "og:description", content: "Premium purpose-driven apparel. Made to remind." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PRODUCTS: Product[] = [
  { id: "mask", name: "The Mask", arabic: "نَفْس", price: 55, tagline: "Refine your soul.", front: maskFront.url, back: maskBack.url },
  { id: "rooted", name: "Rooted With Purpose", arabic: "جذور", price: 60, tagline: "Rooted in faith. Driven by purpose.", front: rootedFront.url, back: rootedBack.url },
  { id: "beyond", name: "Beyond The Distractions", arabic: "تَركيز", price: 55, tagline: "Focus on what truly matters.", front: beyondFront.url, back: beyondBack.url },
  { id: "journey", name: "The Journey Within", arabic: "رِحلة", price: 60, tagline: "The journey within is the real journey.", front: journeyFront.url, back: journeyBack.url },
  { id: "reminder", name: "The Reminder", arabic: "ذِكرى", price: 55, tagline: "Check your nafs. Protect your heart.", front: reminderFront.url, back: reminderBack.url },
  { id: "cover", name: "Cover Your Nafs", arabic: "سِتْر", price: 85, tagline: "Refine your soul. Elevate your purpose.", front: coverFront.url, back: coverBack.url },
  { id: "x1", name: "Homeland", arabic: "وَطَن", price: 55, tagline: "6.3690° S, 34.8888° E — Tanzania.", front: tzFront.url, back: tzBack.url },
  { id: "soul", name: "Soul Over Hype", arabic: "لِلْأَخِرة", price: 60, tagline: "Not for the world. For the hereafter.", front: soulFront.url, back: soulBack.url },
  { id: "journey-v2", name: "The Journey Within V2", arabic: "رِحلة", price: 65, tagline: "The journey within is the real journey.", front: journeyV2Front.url, back: journeyV2Back.url },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CartButton />
      <CartSheet />
      <PreorderBanner />



      {/* Top bar */}
      <header className="border-b border-[var(--gold)]/15">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl text-[var(--gold)]">نَفْس</span>
            <span className="text-xs tracking-luxury uppercase text-muted-foreground hidden sm:inline">
              Est. 2026
            </span>
          </div>
          <nav className="hidden md:flex gap-8 text-[11px] tracking-luxury uppercase text-muted-foreground">
            <a href="#collection" className="hover:text-[var(--gold)] transition">Collection</a>
            <a href="#about" className="hover:text-[var(--gold)] transition">About</a>
            <a href="#faq" className="hover:text-[var(--gold)] transition">FAQ</a>
            <a href={CONTACT_LINK} target="_blank" rel="noreferrer" className="hover:text-[var(--gold)] transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-40 text-center">
          <p className="text-[11px] tracking-luxury uppercase text-[var(--gold)] mb-8">
            ✦ The NAFS Collection ✦
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95]">
            Refine Your Soul.
            <br />
            <span className="text-[var(--gold)] italic">Elevate</span> Your Purpose.
          </h1>
          <p className="mt-10 max-w-xl mx-auto text-sm text-muted-foreground leading-relaxed">
            Each piece is a reminder to know your nafs, refine your soul, and live for a greater purpose.
            This isn't just merch — it's a movement.
          </p>
          <div className="mt-12 flex items-center justify-center gap-6 text-[10px] tracking-luxury uppercase text-muted-foreground">
            <span>240 GSM</span>
            <span className="text-[var(--gold)]">✦</span>
            <span>100% Cotton</span>
            <span className="text-[var(--gold)]">✦</span>
            <span>Made To Remind</span>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section id="collection" className="border-t border-[var(--gold)]/15">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-[11px] tracking-luxury uppercase text-[var(--gold)] mb-3">The Collection</p>
              <h2 className="font-display text-4xl md:text-5xl">Pieces made to remind.</h2>
            </div>
            <p className="hidden md:block text-xs text-muted-foreground max-w-xs text-right">
              Select a size. Every order is confirmed personally over WhatsApp.
            </p>
          </div>

          <p className="md:hidden text-[10px] tracking-luxury uppercase text-[var(--gold)]/80 text-center mb-8">
            ✦ Tap any piece to view front & back ✦
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-[var(--gold)]/15 bg-[var(--card)]">
        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
          <p className="text-[11px] tracking-luxury uppercase text-[var(--gold)] mb-6">About NAFS</p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Nafs <span className="italic text-[var(--gold)]">(نَفْس)</span> is the soul, the self, the inner being.
          </h2>
          <p className="mt-8 text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            At NAFS, we design more than merch — we create reminders for the soul.
            For the days you forget, and the days you rise.
          </p>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-[10px] tracking-luxury uppercase text-muted-foreground">
            {[
              ["Faith", "Inspired Design"],
              ["Purpose", "Driven Brand"],
              ["Made", "To Remind You"],
              ["Timeless", "Aesthetic"],
            ].map(([a, b]) => (
              <div key={a} className="flex flex-col items-center gap-2">
                <span className="text-[var(--gold)] text-lg">✦</span>
                <span>{a}</span>
                <span className="text-muted-foreground/70">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      {/* Footer */}
      <footer className="border-t border-[var(--gold)]/15">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl text-[var(--gold)]">نَفْس</span>
            <span className="text-[10px] tracking-luxury uppercase text-muted-foreground">
              Know Your Nafs · Refine Your Soul · Elevate Your Purpose
            </span>
          </div>
          <div className="flex flex-col md:items-end items-center gap-1">
            <p className="text-[10px] tracking-luxury uppercase text-[var(--gold)]/80">
              Ships Worldwide · From Tanzania
            </p>
            <p className="text-[10px] tracking-luxury uppercase text-muted-foreground">
              © {new Date().getFullYear()} NAFS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
