'use client';

import { useEffect, useRef } from 'react';

/**
 * A soft light that follows the mouse, and lights up the borders of any
 * element with the `spot` class as the cursor passes near it.
 * Mouse only; off for reduced motion.
 */
export default function CursorSpotlight() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      if (!last) return;
      const { clientX: x, clientY: y } = last;
      if (glow.current) {
        glow.current.style.opacity = '1';
        glow.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }
      document.querySelectorAll<HTMLElement>('.spot').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const near = x > r.left - 160 && x < r.right + 160 && y > r.top - 160 && y < r.bottom + 160;
        el.style.setProperty('--sx', `${x - r.left}px`);
        el.style.setProperty('--sy', `${y - r.top}px`);
        el.style.setProperty('--so', near ? '1' : '0');
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      if (glow.current) glow.current.style.opacity = '0';
      document.querySelectorAll<HTMLElement>('.spot').forEach((el) => el.style.setProperty('--so', '0'));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={glow}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(circle, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 35%, transparent 65%)',
        mixBlendMode: 'screen',
      }}
    />
  );
}
