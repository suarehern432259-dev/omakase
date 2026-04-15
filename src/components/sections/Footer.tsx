'use client';

import { STUDIO, TICKER, PRICE, TIMING } from '@/lib/data';

/**
 * Footer — marquee ticker with brand phrases, practical info, colophon.
 */

export default function Footer() {
  // Double the ticker so the -50% animation loops seamlessly
  const ticker = [...TICKER, ...TICKER];

  return (
    <footer className="pt-14 pb-28 relative">
      {/* Marquee */}
      <div className="overflow-hidden py-6 border-y border-[var(--divider)] mb-10">
        <div className="tick-rail overline text-[0.75rem]">
          {ticker.map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-3 shrink-0">
              {item}
              <span className="text-[var(--accent)]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Practical */}
      <div className="section pt-0 pb-0">
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-baseline">
            <span className="overline">price</span>
            <span className="font-display text-[1.05rem]">
              {PRICE.amount} <span className="font-mono text-[0.8rem] tracking-[0.18em]">{PRICE.currency}</span>
              <span className="overline ml-2">per seat</span>
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="overline">includes</span>
            <span className="font-display italic text-[0.95rem] text-[var(--fg-soft)] text-right max-w-[24ch]">
              {PRICE.inclusive}
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="overline">arrival / first course</span>
            <span className="font-mono text-[0.9rem] tracking-[0.1em]">
              {TIMING.arrival} / {TIMING.firstCourse}
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="overline">address</span>
            <span className="font-display text-[0.95rem] text-[var(--fg)] text-right">
              {STUDIO.street}
              <br />
              <span className="text-[var(--fg-soft)]">{STUDIO.district}, {STUDIO.city}</span>
            </span>
          </div>

          <hr className="hairline mt-4" />

          {/* Colophon */}
          <div className="flex flex-col gap-2 mt-2">
            <span className="font-display italic text-[0.85rem] text-[var(--fg-soft)] leading-relaxed max-w-[40ch]">
              {STUDIO.note}
            </span>
            <a
              href={STUDIO.studioLink}
              target="_blank"
              rel="noopener noreferrer"
              className="overline flex items-center gap-2 hover:text-[var(--accent)] transition-colors w-fit"
            >
              {STUDIO.studioCredit}
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
