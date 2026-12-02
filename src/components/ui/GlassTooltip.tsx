'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LiquidGlass from '@/components/ui/LiquidGlass';

/** Small liquid-glass bubble shown above its child on hover or keyboard focus. */
export default function GlassTooltip({
  label,
  children,
  side = 'top',
}: {
  label: ReactNode;
  children: ReactNode;
  side?: 'top' | 'right';
}) {
  const [open, setOpen] = useState(false);
  const top = side === 'top';

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            className={`pointer-events-none absolute z-50 ${
              top ? 'bottom-full left-1/2 mb-3' : 'left-full top-1/2 ml-3'
            }`}
            style={top ? { x: '-50%' } : { y: '-50%' }}
            initial={{ opacity: 0, scale: 0.9, ...(top ? { y: 6 } : { x: -6 }) }}
            animate={{ opacity: 1, scale: 1, ...(top ? { y: 0 } : { x: 0 }) }}
            exit={{ opacity: 0, scale: 0.95, ...(top ? { y: 4 } : { x: -4 }) }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          >
            <LiquidGlass
              as="span"
              bezel={8}
              strength={22}
              className="block whitespace-nowrap rounded-full border border-white/[0.14] bg-[#0b0d10]/60 px-3 py-1.5 text-xs font-medium text-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            >
              <span className="relative">{label}</span>
            </LiquidGlass>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
