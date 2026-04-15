'use client';

import { useEffect, useState } from 'react';
import {
  setMainButton,
  setBackButton,
  haptic,
  isInTelegram,
} from '@/lib/telegram';
import type { TableDate } from '@/lib/data';
import { CHEF, STUDIO, PRICE } from '@/lib/data';

type Props = {
  table: TableDate;
  details: { name: string; partySize: number; allergies: string };
  onClose: () => void;
};

/**
 * ConfirmSheet — shown after successful booking submission.
 * Haptic success on mount, MainButton = "close", BackButton closes too.
 */

function referenceNo(iso: string, name: string): string {
  // Compact deterministic-looking reference for the copy.
  // Not actually sent anywhere — pure demo.
  const base = iso.replace(/-/g, '');
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
  return `HL-${base}-${initials || 'XX'}`;
}

export default function ConfirmSheet({ table, details, onClose }: Props) {
  const [hasTgButton, setHasTgButton] = useState(false);

  useEffect(() => {
    setHasTgButton(isInTelegram());
    haptic('success');

    const mb = setMainButton({
      text: 'close',
      onClick: () => {
        haptic('light');
        onClose();
      },
    });

    const bb = setBackButton(() => {
      haptic('light');
      onClose();
    });

    return () => {
      mb();
      bb();
    };
  }, [onClose]);

  const ref = referenceNo(table.isoDate, details.name);

  const copyReference = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(ref).catch(() => undefined);
      haptic('selection');
    }
  };

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Booking confirmed">
      <div className="app-shell flex flex-col">
        <div className="section pt-[calc(env(safe-area-inset-top)+2.5rem)] pb-6 flex-1 flex flex-col">
          {/* Celebratory kanji */}
          <div className="flex flex-col items-center mt-4 mb-8">
            <div className="font-jp text-[6rem] leading-[0.9] text-[var(--accent)]">
              承
            </div>
            <div className="overline mt-3">承りました · accepted</div>
          </div>

          <h2 className="font-display italic text-[1.65rem] text-center leading-tight text-[var(--fg)] mb-3">
            the table is held.
          </h2>
          <p className="text-center font-body text-[0.95rem] text-[var(--fg-soft)] leading-relaxed max-w-[36ch] mx-auto mb-10">
            Hiro will message you in this chat within twelve hours to confirm
            the seating and take care of the final details.
          </p>

          <hr className="hairline mb-6" />

          {/* Receipt */}
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-baseline">
              <span className="overline">date</span>
              <span className="font-display text-[1.05rem] text-[var(--fg)]">
                {table.weekday} · {table.day} {table.monthName}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="overline">guest</span>
              <span className="font-display text-[1.05rem] text-[var(--fg)]">
                {details.name}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="overline">party</span>
              <span className="font-display text-[1.05rem] text-[var(--fg)]">
                {details.partySize === 1 ? 'one guest' : `${details.partySize} guests`}
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="overline">amount held</span>
              <span className="font-mono text-[0.95rem]">
                {details.partySize * PRICE.amount} {PRICE.currency}
              </span>
            </div>

            {details.allergies && (
              <div>
                <span className="overline block mb-2">passed to the chef</span>
                <p className="font-display italic text-[var(--fg-soft)] leading-relaxed text-[0.95rem]">
                  &ldquo;{details.allergies}&rdquo;
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={copyReference}
              className="mt-2 flex items-center justify-between pt-3 border-t border-[var(--divider)] w-full text-left"
            >
              <span className="overline">reference</span>
              <span className="font-mono text-[0.85rem] tracking-[0.08em] text-[var(--fg)] flex items-center gap-2">
                {ref}
                <span className="overline text-[var(--accent)]">tap to copy</span>
              </span>
            </button>
          </div>

          <hr className="hairline my-8" />

          {/* Soft signature */}
          <div className="flex flex-col items-center gap-1 mb-8">
            <span className="hand text-[1.8rem] text-[var(--accent-soft)]">
              {CHEF.signature}
            </span>
            <span className="overline">
              {CHEF.nameLatin} · {STUDIO.district}
            </span>
          </div>

          {/* Close link for users whose TG MainButton isn't available (e.g. mock mode) */}
          {!hasTgButton && (
            <button
              type="button"
              className="pill pill-outline mt-10 self-center"
              onClick={onClose}
            >
              close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
