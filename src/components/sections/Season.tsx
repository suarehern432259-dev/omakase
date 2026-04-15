'use client';

import { CURRENT_SEASON } from '@/lib/data';
import Reveal from '@/components/ui/Reveal';

/**
 * Season section — current seasonal set (8 courses).
 * Each course is rendered as a specimen row: kanji | body | index.
 */

export default function Season() {
  const { kanji, romaji, label, descriptor, issue, period, courses } = CURRENT_SEASON;

  return (
    <section className="section py-12 relative">
      {/* Season masthead */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex flex-col gap-1">
          <span className="overline">{issue}</span>
          <span className="overline">{period}</span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="font-jp text-[2.8rem] leading-none text-[var(--fg)]">
            {kanji}
          </span>
          <span className="overline" style={{ color: 'var(--accent)' }}>
            {romaji} · {label}
          </span>
        </div>
      </div>

      <Reveal as="div" className="mb-10">
        <h2 className="font-display italic text-[1.8rem] leading-[1.2] text-[var(--fg)] tracking-[-0.015em]">
          <span className="text-[var(--muted)] not-italic font-mono text-[0.7rem] tracking-[0.22em] uppercase block mb-3">
            § I &mdash; the set
          </span>
          {descriptor}
        </h2>
      </Reveal>

      <hr className="hairline mb-2" />

      {/* Course list */}
      <div>
        {courses.map((course, i) => (
          <Reveal
            key={course.index}
            as="div"
            className="course-row"
            delay={i * 40}
          >
            <div className="course-kanji">{course.kanji}</div>
            <div className="course-body">
              <span className="course-romaji">{course.romaji}</span>
              <span className="course-title">{course.english}</span>
              <span className="course-note">{course.note}</span>
            </div>
            <div className="course-index">{course.index}</div>
          </Reveal>
        ))}
      </div>

      {/* Closing paragraph — quiet */}
      <div className="mt-8 flex flex-col gap-1">
        <span className="overline">one seating · 19:30 — 23:00</span>
        <span className="overline">no substitutions · tell us about allergies</span>
      </div>
    </section>
  );
}
