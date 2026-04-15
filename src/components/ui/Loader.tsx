'use client';

import { useEffect, useState } from 'react';

type Props = { onDone?: () => void };

/**
 * Minimal loader — kanji 任 breathes in, accent line draws, fades out.
 * Total duration ~1200ms. Module-level flag prevents replay on return visits.
 */

let hasPlayed = false;

export default function Loader({ onDone }: Props) {
  const [done, setDone] = useState(hasPlayed);

  useEffect(() => {
    if (hasPlayed) {
      onDone?.();
      return;
    }
    const timeout = window.setTimeout(() => {
      hasPlayed = true;
      setDone(true);
      onDone?.();
    }, 1200);
    return () => window.clearTimeout(timeout);
  }, [onDone]);

  if (done && hasPlayed) {
    // Unmount fully after 700ms (fade duration).
    return null;
  }

  return (
    <div className="loader" data-done={done ? 'true' : 'false'} aria-hidden="true">
      <div className="flex flex-col items-center gap-0">
        <div className="font-jp loader-kanji">任</div>
        <div className="loader-line" />
      </div>
    </div>
  );
}
