'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Pulls its child gently toward the cursor when the mouse comes close.
 * Mouse only (no effect on touch) and off when the user prefers reduced motion.
 */
export default function Magnetic({
  children,
  strength = 0.15, // share of the cursor offset the element follows
  range = 45, // px around the element where the pull starts
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const near =
          e.clientX > r.left - range &&
          e.clientX < r.right + range &&
          e.clientY > r.top - range &&
          e.clientY < r.bottom + range;
        mx.set(near ? dx * strength : 0);
        my.set(near ? dy * strength : 0);
      });
    };
    const reset = () => {
      mx.set(0);
      my.set(0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
    };
  }, [mx, my, strength, range]);

  return (
    <motion.span ref={ref} style={{ x, y }} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
}
