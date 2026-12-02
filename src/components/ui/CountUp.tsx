'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/**
 * Counts up from 0 to `value` the first time it scrolls into view.
 * The real number is in the HTML from the start (for search engines and no-JS);
 * the count-up only runs in the browser.
 */
export default function CountUp({
  value,
  prefix = '',
  duration = 1.4,
  className,
}: {
  value: number;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !value) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.textContent = prefix + fmt(0);
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const controls = animate(0, value, {
          duration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => (el.textContent = prefix + fmt(v)),
        });
        stop = () => controls.stop();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
      el.textContent = prefix + fmt(value);
    };
  }, [value, prefix, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {prefix + fmt(value)}
    </span>
  );
}
