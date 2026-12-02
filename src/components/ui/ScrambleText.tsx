'use client';

import { useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*';

/**
 * Text that "decodes" itself: random characters settle into the real text
 * left to right. The real text is in the HTML from the start, so it's never
 * missing for search engines, screen readers or no-JS visitors.
 */
export default function ScrambleText({
  text,
  delay = 400,
  duration = 900,
  className,
}: {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const scrambled = () =>
      text
        .split('')
        .map((c) => (c === ' ' || c === '.' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
        .join('');

    el.textContent = scrambled();
    let start = 0;
    let last = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const settled = Math.floor(p * text.length);
      // change the random letters every ~45ms so it reads as flicker, not noise
      if (t - last > 45 || p === 1) {
        last = t;
        el.textContent =
          text.slice(0, settled) +
          text
            .slice(settled)
            .split('')
            .map((c) => (c === ' ' || c === '.' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
            .join('');
      }
      if (p < 1) frame = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    const timer = setTimeout(() => (frame = requestAnimationFrame(tick)), delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [text, delay, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
