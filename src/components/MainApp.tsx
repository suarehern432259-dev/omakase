'use client';

import { useEffect, useState } from 'react';
import {
  initTelegram,
  isInTelegram,
  isMockTgEnabled,
  hideMainButton,
} from '@/lib/telegram';
import type { TableDate } from '@/lib/data';

import Loader from './ui/Loader';
import DesktopSplash from './ui/DesktopSplash';
import Hero from './sections/Hero';
import Season from './sections/Season';
import Calendar from './sections/Calendar';
import Footer from './sections/Footer';
import BookingSheet from './ui/BookingSheet';
import ConfirmSheet from './ui/ConfirmSheet';

type Stage = 'boot' | 'desktop' | 'app' | 'booking' | 'confirmed';

/**
 * MainApp — top-level state machine.
 *
 *   boot ─► (in TG or ?mock_tg=1) ─► app ─► booking ─► confirmed
 *                        │
 *                        └─► (neither) ─► desktop splash
 */

export default function MainApp() {
  const [stage, setStage] = useState<Stage>('boot');
  const [selected, setSelected] = useState<TableDate | null>(null);
  const [booked, setBooked] = useState<null | {
    table: TableDate;
    details: { name: string; partySize: number; allergies: string };
  }>(null);

  // Boot: initialise TG, decide stage.
  useEffect(() => {
    const cleanup = initTelegram(() => {
      const live = isInTelegram() || isMockTgEnabled();
      setStage(live ? 'app' : 'desktop');
    });
    return cleanup;
  }, []);

  // Hide TG MainButton whenever we're on the main scroll view (no booking
  // sheet active) — the calendar rows themselves are the CTA here.
  useEffect(() => {
    if (stage === 'app') {
      hideMainButton();
    }
  }, [stage]);

  if (stage === 'boot') {
    return <Loader />;
  }

  if (stage === 'desktop') {
    return <DesktopSplash />;
  }

  return (
    <>
      <main className="app-shell">
        <Hero />
        <Season />
        <Calendar
          onSelect={(table) => {
            setSelected(table);
            setStage('booking');
          }}
        />
        <Footer />
      </main>

      {stage === 'booking' && selected && (
        <BookingSheet
          table={selected}
          onCancel={() => {
            setSelected(null);
            setStage('app');
          }}
          onConfirmed={(details) => {
            setBooked({ table: selected, details });
            setStage('confirmed');
          }}
        />
      )}

      {stage === 'confirmed' && booked && (
        <ConfirmSheet
          table={booked.table}
          details={booked.details}
          onClose={() => {
            setBooked(null);
            setSelected(null);
            setStage('app');
          }}
        />
      )}
    </>
  );
}
