'use client';

import { CHEF, STUDIO } from '@/lib/data';

/**
 * Hero — the first screen inside TG Mini App.
 *
 * Mobile-first layout (narrow viewport ~375–430px). Kanji is the anchor,
 * chef quote is the rhythmic payload, meta data frames it like a
 * magazine cover.
 */

export default function Hero() {
  return (
    <section className="section pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-10 relative">
      {/* Meta top row */}
      <div className="flex justify-between items-baseline overline mb-10">
        <span>{STUDIO.kanji} · {STUDIO.name}</span>
        <span>MMXXVI</span>
      </div>

      {/* Headline kanji — big, centered. Rule under sweeps in. */}
      <div className="flex flex-col items-start gap-6 mb-10">
        <div className="kanji-hero text-[5.5rem] leading-[0.85] tracking-[-0.05em]">
          任せ
        </div>
        <div className="overline">entrusted to the chef</div>
      </div>

      <hr className="hairline mb-8" />

      {/* Chef philosophy — display-serif italic, multi-line */}
      <blockquote className="font-display italic text-[1.35rem] leading-[1.45] tracking-[-0.01em] text-[var(--fg)] mb-7">
        Eight seats.
        <br />
        One table.
        <br />
        <span className="text-[var(--accent)]">One meal at a time.</span>
      </blockquote>

      <p className="font-body text-[0.95rem] leading-[1.55] text-[var(--fg-soft)] mb-6 max-w-[38ch]">
        Japanese discipline in Nordic soil — a single seating, for eight guests,
        once every few days. You dine on what the season whispers.
      </p>

      {/* Chef attribution */}
      <div className="flex items-baseline gap-3 mt-8">
        <span className="hand text-[1.8rem] leading-none">{CHEF.signature}</span>
        <div className="flex flex-col">
          <span className="font-display text-[0.92rem] text-[var(--fg)] leading-none">
            {CHEF.nameLatin}
          </span>
          <span className="overline mt-[4px]">{CHEF.origin}</span>
        </div>
      </div>

      {/* Tiny vertical kanji decoration on right spine */}
      <div
        className="absolute top-20 right-4 writing-vrl overline opacity-60"
        aria-hidden
      >
        set no. XII · haru
      </div>
    </section>
  );
}
