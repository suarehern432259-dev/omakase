'use client';

import { useEffect, useRef } from 'react';

type Props = {
  as?: 'div' | 'section' | 'article' | 'p' | 'li';
  className?: string;
  delay?: number;       // in ms, passed as --reveal-delay
  once?: boolean;       // default true
  children: React.ReactNode;
};

/**
 * Intersection-observer-driven reveal wrapper.
 *
 * Adds [data-reveal='in'] when the element enters viewport,
 * which triggers opacity + translate defined in globals.css.
 *
 * Reading-pace timing (~680ms + ease-paper) — not a "loading indicator".
 */
export default function Reveal({
  as = 'div',
  className,
  delay = 0,
  once = true,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.dataset.reveal = 'in';
            if (once) io.unobserve(target);
          } else if (!once) {
            target.dataset.reveal = '';
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const style = { ['--reveal-delay' as string]: delay } as React.CSSProperties;
  const dataAttr = { 'data-reveal': '' };

  if (as === 'section') {
    return (
      <section ref={ref as React.Ref<HTMLElement>} className={className} style={style} {...dataAttr}>
        {children}
      </section>
    );
  }
  if (as === 'article') {
    return (
      <article ref={ref as React.Ref<HTMLElement>} className={className} style={style} {...dataAttr}>
        {children}
      </article>
    );
  }
  if (as === 'p') {
    return (
      <p ref={ref as React.Ref<HTMLParagraphElement>} className={className} style={style} {...dataAttr}>
        {children}
      </p>
    );
  }
  if (as === 'li') {
    return (
      <li ref={ref as React.Ref<HTMLLIElement>} className={className} style={style} {...dataAttr}>
        {children}
      </li>
    );
  }
  return (
    <div ref={ref} className={className} style={style} {...dataAttr}>
      {children}
    </div>
  );
}
