'use client';

import { TABLES, type TableDate } from '@/lib/data';
import Reveal from '@/components/ui/Reveal';
import { haptic } from '@/lib/telegram';

type Props = {
  onSelect: (date: TableDate) => void;
};

/**
 * Calendar — six upcoming tables.
 * Tapping a row with seats available triggers a light haptic and opens
 * the booking sheet via the onSelect callback.
 */

function seatsCopy(seats: number): React.ReactNode {
  if (seats === 0) return <>full · waitlist</>;
  if (seats === 1) return <><b>one</b> seat</>;
  if (seats === 2) return <><b>two</b> seats</>;
  if (seats === 8) return <><b>all eight</b> seats</>;
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  return <><b>{words[seats] ?? seats}</b> seats</>;
}

export default function Calendar({ onSelect }: Props) {
  return (
    <section className="section py-12 relative">
      {/* Masthead */}
      <div className="flex justify-between items-baseline mb-8">
        <div className="flex flex-col">
          <span className="overline">§ II &mdash; the calendar</span>
          <span className="font-display italic text-[1.55rem] leading-tight mt-1 text-[var(--fg)]">
            next tables
          </span>
        </div>
        <span className="overline">six dates</span>
      </div>

      <hr className="hairline mb-2" />

      {/* Table list */}
      <div>
        {TABLES.map((table, i) => (
          <Reveal
            key={table.id}
            as="div"
            delay={i * 60}
          >
            <button
              type="button"
              className="cal-row w-full text-left"
              data-full={table.seatsOpen === 0 ? 'true' : 'false'}
              disabled={table.seatsOpen === 0}
              onClick={() => {
                if (table.seatsOpen === 0) return;
                haptic('light');
                onSelect(table);
              }}
              aria-label={`Book ${table.weekday} ${table.day} ${table.monthName}, ${table.seatsOpen} seats remaining`}
            >
              <div className="flex flex-col">
                <span className="cal-date">{table.day}</span>
                <span className="cal-month-roman">{table.monthRoman}</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="cal-day">{table.weekday} · {table.monthName}</span>
                <span className="cal-seats">{seatsCopy(table.seatsOpen)}</span>
                {table.note && (
                  <span className="font-mono text-[0.68rem] tracking-[0.2em] uppercase mt-1"
                    style={{ color: table.seatsOpen === 0 ? 'var(--muted)' : 'var(--accent-soft)' }}>
                    {table.note}
                  </span>
                )}
              </div>
              <div className="font-mono text-[0.7rem] tracking-[0.22em] uppercase text-[var(--muted)] pl-2">
                {table.seatsOpen === 0 ? '—' : 'book ↗'}
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Summary line */}
      <div className="mt-8 text-[var(--fg-soft)] italic font-display text-[0.95rem] leading-relaxed max-w-[38ch]">
        One seating per evening. Arrival at <span className="font-mono not-italic tracking-[0.08em]">19:00</span>,
        first course <span className="font-mono not-italic tracking-[0.08em]">19:30</span>.
      </div>
    </section>
  );
}
