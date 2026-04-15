'use client';

import { STUDIO } from '@/lib/data';

/**
 * Desktop splash — shown when the app is loaded outside Telegram.
 * Preserves brand language but redirects the visitor to launch via Telegram.
 *
 * Includes a dev-mode hint for the ?mock_tg=1 query — useful in preview.
 */

export default function DesktopSplash() {
  return (
    <main className="app-shell min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-[620px] w-full flex flex-col items-center text-center gap-10">
        {/* Marque — outside-TG editorial frame */}
        <div className="w-full flex justify-between items-baseline overline">
          <span>RUMINŌ · studio demo</span>
          <span>MMXXVI</span>
        </div>

        {/* Kanji hero */}
        <div className="flex flex-col items-center gap-6">
          <div className="font-jp text-[7rem] leading-[0.9] tracking-[-0.04em] text-[var(--fg)]">
            任せ
          </div>
          <div className="font-display text-[2.4rem] leading-tight text-[var(--fg)] tracking-[-0.02em]">
            OMAKASE
          </div>
          <div className="overline">Hiro Larsen · Nørrebro</div>
        </div>

        <p className="font-display text-[1.1rem] leading-[1.55] text-[var(--fg-soft)] italic max-w-[440px]">
          &ldquo;Eight seats. One table. One meal at a time.&rdquo;
          <span className="block mt-4 not-italic font-mono text-[0.7rem] tracking-[0.22em] uppercase text-[var(--muted)]">
            — the chef
          </span>
        </p>

        <div className="w-full max-w-[380px] flex flex-col gap-4 items-center">
          <hr className="hairline w-full" />
          <p className="text-[var(--fg-soft)] font-body text-[0.95rem] leading-relaxed">
            This is a <span className="font-mono tracking-[0.1em]">TELEGRAM MINI APP</span>.
            Bookings are only accepted inside the bot.
          </p>

          {/* Launch CTAs */}
          <div className="flex flex-col gap-3 mt-2 w-full">
            <a
              href={STUDIO.botLink}
              className="pill"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Telegram
              <span aria-hidden>↗</span>
            </a>
            <a
              href="?mock_tg=1"
              className="pill pill-outline"
              aria-label="Preview the mini app on desktop"
            >
              preview without telegram
            </a>
          </div>
        </div>

        <hr className="hairline w-full" />

        {/* Colophon */}
        <div className="flex justify-between items-baseline w-full overline">
          <span>Demo · no real booking</span>
          <a href={STUDIO.studioLink} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors">
            {STUDIO.studioCredit} ↗
          </a>
        </div>
      </div>
    </main>
  );
}
