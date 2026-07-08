const FAQ: Array<{ q: string; a: string }> = [
  {
    q: "Why can't I order right now?",
    a: "We're in showcase mode. The site is here so you can explore the collection and share it with your people. Pre-orders open once the countdown at the top reaches zero.",
  },
  {
    q: "How does the pre-order work?",
    a: "When pre-orders open, you'll select your size and confirm your order over WhatsApp. Every order is handled personally so we can make sure the piece is right for you.",
  },
  {
    q: "What are the pieces made of?",
    a: "240 GSM 100% cotton, pre-shrunk, built for a relaxed drop-shoulder fit. Designed to feel heavy in the hand and soft on the skin.",
  },
  {
    q: "Where do you ship?",
    a: "We ship worldwide from Tanzania. Regional shipping details and timelines will be shared when pre-orders open.",
  },
  {
    q: "What if the size doesn't fit?",
    a: "Check the Size Guide on each product before ordering. Reach out over WhatsApp within 7 days of delivery and we'll work it out with you.",
  },
  {
    q: "Will these designs restock?",
    a: "Most drops are limited. Some pieces will return, others won't. If a design speaks to you, don't wait.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-[var(--gold)]/15">
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-luxury uppercase text-[var(--gold)] mb-3">
            Frequently Asked
          </p>
          <h2 className="font-display text-4xl md:text-5xl">Answers before you ask.</h2>
        </div>
        <div className="divide-y divide-[var(--gold)]/15 border-y border-[var(--gold)]/15">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-6 px-2">
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-display text-xl md:text-2xl text-foreground">{item.q}</h3>
                <span className="text-[var(--gold)] text-2xl font-display leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
