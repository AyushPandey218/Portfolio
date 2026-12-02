'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import LiquidGlass from '@/components/ui/LiquidGlass';

const EVENT = 'app-toast';

/** Show a small glass toast at the bottom of the screen, e.g. toast('Email copied'). */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

export default function Toaster() {
  const [item, setItem] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      setItem({ id: Date.now(), message });
      clearTimeout(timer);
      timer = setTimeout(() => setItem(null), 2200);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[1100] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {item && (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            <LiquidGlass
              bezel={14}
              strength={34}
              className="flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0b0d10]/55 py-2 pl-2 pr-4 text-sm text-white/90 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9FE870] text-[#163300]">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="relative">{item.message}</span>
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
