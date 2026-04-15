'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  setMainButton,
  setBackButton,
  haptic,
  isInTelegram,
} from '@/lib/telegram';
import type { TableDate } from '@/lib/data';
import { PRICE, CURRENT_SEASON, TIMING } from '@/lib/data';

type Props = {
  table: TableDate;
  onCancel: () => void;
  onConfirmed: (data: { name: string; partySize: number; allergies: string }) => void;
};

/**
 * BookingSheet — full-screen overlay. Two-step form:
 *   1) name · party size · allergies
 *   2) summary with Confirm via TG MainButton
 *
 * MainButton text and handler update as the form state changes.
 */

export default function BookingSheet({ table, onCancel, onConfirmed }: Props) {
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [name, setName] = useState('');
  const [partySize, setPartySize] = useState(1);
  const [allergies, setAllergies] = useState('');

  const canProceed = useMemo(
    () => name.trim().length >= 2 && partySize >= 1 && partySize <= table.seatsOpen,
    [name, partySize, table.seatsOpen]
  );

  const mainLabel =
    step === 'form'
      ? canProceed
        ? 'Review booking'
        : 'Your name, please'
      : `Confirm · ${partySize * PRICE.amount} ${PRICE.currency}`;

  const mainActive = step === 'form' ? canProceed : true;

  // Main forward action — wired to TG MainButton and to the inline fallback
  // button shown when the app runs outside Telegram.
  const handleMain = useCallback(() => {
    if (!mainActive) return;
    if (step === 'form') {
      haptic('light');
      setStep('review');
      return;
    }
    haptic('success');
    onConfirmed({
      name: name.trim(),
      partySize,
      allergies: allergies.trim(),
    });
  }, [mainActive, step, name, partySize, allergies, onConfirmed]);

  // Wire TG BackButton — always goes back one step (or cancels).
  useEffect(() => {
    const cleanup = setBackButton(() => {
      haptic('light');
      if (step === 'review') setStep('form');
      else onCancel();
    });
    return cleanup;
  }, [step, onCancel]);

  // Wire TG MainButton — text + handler depend on step/validity.
  useEffect(() => {
    const cleanup = setMainButton({
      text: mainLabel,
      active: mainActive,
      onClick: handleMain,
    });
    return cleanup;
  }, [mainLabel, mainActive, handleMain]);

  // Track whether we have a "real" TG MainButton. When false we render an
  // inline pill-button as a fallback so the flow is reachable in dev/preview.
  const [hasTgButton, setHasTgButton] = useState(false);
  useEffect(() => {
    setHasTgButton(isInTelegram());
  }, []);

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Booking form">
      {/* Header */}
      <div className="sheet-header">
        <div className="flex flex-col">
          <span className="overline">
            {step === 'form' ? '§ III — your details' : '§ IV — review'}
          </span>
          <span className="font-display text-[1.35rem] italic text-[var(--fg)] leading-tight mt-1">
            {step === 'form' ? 'hold a seat' : 'confirm your table'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => { haptic('light'); onCancel(); }}
          className="overline hover:text-[var(--accent)] transition-colors"
          aria-label="Close"
        >
          close
        </button>
      </div>

      {/* Body */}
      <div className="section pt-4 pb-20">
        {/* Summary pinned on top of body */}
        <div className="border border-[var(--divider)] rounded-[2px] p-5 mb-8 bg-[var(--surface)]">
          <div className="flex justify-between items-baseline mb-3">
            <span className="overline">the table</span>
            <span className="overline">{CURRENT_SEASON.romaji} · {CURRENT_SEASON.label}</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-[2.8rem] leading-[0.9] text-[var(--fg)]">
              {table.day}
            </span>
            <div className="flex flex-col">
              <span className="cal-day">{table.weekday} · {table.monthName}</span>
              <span className="cal-seats">
                <b>{table.seatsOpen}</b> seats remain
              </span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--divider)] flex justify-between items-baseline">
            <span className="overline">arrival</span>
            <span className="font-mono text-[0.85rem] tracking-[0.1em]">{TIMING.arrival}</span>
          </div>
        </div>

        {step === 'form' ? (
          <div className="flex flex-col gap-6">
            <div className="field">
              <label className="field-label" htmlFor="booking-name">your name</label>
              <input
                id="booking-name"
                type="text"
                className="field-input"
                placeholder="How shall we greet you?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={80}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="booking-party">party size</label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  className="w-11 h-11 border border-[var(--divider)] rounded-full font-display text-xl active:bg-[var(--surface)] disabled:opacity-30"
                  onClick={() => { haptic('selection'); setPartySize((s) => Math.max(1, s - 1)); }}
                  disabled={partySize <= 1}
                  aria-label="Decrease party size"
                >−</button>
                <span className="font-display text-[1.85rem] tabular-nums min-w-[2ch] text-center">
                  {partySize}
                </span>
                <button
                  type="button"
                  className="w-11 h-11 border border-[var(--divider)] rounded-full font-display text-xl active:bg-[var(--surface)] disabled:opacity-30"
                  onClick={() => { haptic('selection'); setPartySize((s) => Math.min(table.seatsOpen, s + 1)); }}
                  disabled={partySize >= table.seatsOpen}
                  aria-label="Increase party size"
                >+</button>
                <span className="overline ml-3">of {table.seatsOpen} available</span>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="booking-allergies">
                allergies · dietary notes
              </label>
              <textarea
                id="booking-allergies"
                className="field-textarea"
                rows={3}
                placeholder="Gluten, dairy, shellfish, anything the chef should know."
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                maxLength={400}
              />
              <span className="overline mt-1">optional · helps Hiro plan the set</span>
            </div>

            <p className="text-[var(--fg-soft)] font-display italic text-[0.92rem] leading-relaxed mt-2">
              Bookings are provisional until Hiro messages you in Telegram —
              usually within twelve hours.
            </p>

            {!hasTgButton && (
              <button
                type="button"
                className="pill w-full mt-6 disabled:opacity-40"
                disabled={!mainActive}
                onClick={handleMain}
              >
                {mainLabel}
                <span aria-hidden>→</span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-baseline">
              <span className="overline">in the name of</span>
              <span className="font-display text-[1.05rem] text-[var(--fg)]">{name}</span>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="overline">party</span>
              <span className="font-display text-[1.05rem] text-[var(--fg)]">
                {partySize}
                <span className="overline ml-2">
                  {partySize === 1 ? 'one guest' : `${partySize} guests`}
                </span>
              </span>
            </div>

            {allergies && (
              <div>
                <span className="overline block mb-2">notes to the chef</span>
                <p className="font-display italic text-[var(--fg-soft)] leading-relaxed text-[0.95rem]">
                  &ldquo;{allergies}&rdquo;
                </p>
              </div>
            )}

            <hr className="hairline my-2" />

            <div className="flex justify-between items-baseline">
              <span className="overline">per seat</span>
              <span className="font-mono text-[0.95rem]">{PRICE.amount} {PRICE.currency}</span>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="overline">total</span>
              <span className="font-display text-[1.35rem] text-[var(--accent)]">
                {partySize * PRICE.amount}
                <span className="font-mono text-[0.8rem] tracking-[0.15em] ml-1">
                  {PRICE.currency}
                </span>
              </span>
            </div>

            <p className="text-[var(--fg-soft)] font-display italic text-[0.9rem] leading-relaxed mt-4 max-w-[36ch]">
              Tap <span className="not-italic font-mono tracking-[0.08em]">Confirm</span> below.
              We&rsquo;ll hold the seat and follow up in this chat.
            </p>

            {!hasTgButton && (
              <>
                <button
                  type="button"
                  className="pill w-full mt-6"
                  onClick={handleMain}
                >
                  {mainLabel}
                </button>
                <button
                  type="button"
                  className="pill pill-outline w-full"
                  onClick={() => { haptic('light'); setStep('form'); }}
                >
                  edit details
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
