'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useSpotify } from '@/lib/useSpotify';
import LiquidGlass from '@/components/ui/LiquidGlass';

const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/**
 * A spinning vinyl in the corner while you're listening on Spotify.
 * Hover or tap shows the song, artist and progress. Hidden when nothing is playing.
 */
export default function NowPlaying() {
  const track = useSpotify();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const pointer = useRef('');
  const box = useRef<HTMLDivElement>(null);

  // Phones: tapping anywhere else closes the song card.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);
  const bar = useRef<HTMLSpanElement>(null);
  const time = useRef<HTMLSpanElement>(null);

  const spotify = track.playing ? track : null;
  // when the song started / will end, in this browser's clock
  const start = spotify ? spotify.fetchedAt - spotify.progressMs : undefined;
  const end = spotify && spotify.durationMs ? (start as number) + spotify.durationMs : undefined;

  // Progress bar + time, updated every second without re-rendering.
  useEffect(() => {
    if (!start || !end) return;
    const update = () => {
      const now = Math.min(Date.now(), end);
      const pct = ((now - start) / (end - start)) * 100;
      if (bar.current) bar.current.style.width = `${Math.max(0, Math.min(100, pct))}%`;
      if (time.current) time.current.textContent = `${fmt(now - start)} / ${fmt(end - start)}`;
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [start, end, open]);

  const show = !!spotify && pathname !== '/card';
  const href = spotify?.url ?? 'https://open.spotify.com';

  return (
    <AnimatePresence>
      {show && spotify && (
        <motion.div
          key="now-playing"
          ref={box}
          className="fixed bottom-[84px] right-5 z-40 flex flex-col items-end sm:flex-row sm:items-center sm:justify-end"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
        >
          <AnimatePresence>
            {open && (
              <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                // phones: pops up above the vinyl; desktop: slides out beside it
                className="mb-2 sm:mb-0 sm:mr-2"
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              >
                <LiquidGlass
                  bezel={14}
                  strength={34}
                  className="flex w-[min(300px,calc(100vw-40px))] sm:w-[260px] items-center gap-3 rounded-2xl border border-white/[0.14] bg-[#0b0d10]/95 sm:bg-[#0b0d10]/60 p-3 sm:p-2.5 sm:pr-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
                >
                  {spotify.albumArt && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={spotify.albumArt} alt="" width={48} height={48} className="relative h-12 w-12 shrink-0 rounded-lg object-cover" />
                  )}
                  <span className="relative min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1ed760]">
                      <span className="np-bars" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      Now playing
                    </span>
                    <span className="mt-0.5 block truncate text-sm sm:text-[13px] font-semibold text-white">{spotify.song}</span>
                    <span className="block truncate text-xs sm:text-[11px] text-white/55">{spotify.artist}</span>
                    {start && end && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                          <span ref={bar} className="absolute inset-y-0 left-0 rounded-full bg-[#1ed760]" />
                        </span>
                        <span ref={time} className="text-[9px] tabular-nums text-white/45" />
                      </span>
                    )}
                  </span>
                </LiquidGlass>
              </motion.a>
            )}
          </AnimatePresence>

          <button
            type="button"
            aria-label={`Now playing: ${spotify.song} by ${spotify.artist}`}
            aria-expanded={open}
            onPointerDown={(e) => (pointer.current = e.pointerType)}
            onClick={() =>
              pointer.current === 'mouse'
                ? window.open(href, '_blank', 'noopener')
                : // phones: the status button shows the song in its own slide-out
                  window.dispatchEvent(new CustomEvent('status:show-music'))
            }
            className="vinyl relative h-12 w-12 shrink-0 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
          >
            <span className="vinyl__disc absolute inset-0 rounded-full">
              {spotify.albumArt && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={spotify.albumArt} alt="" className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover" />
              )}
              <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b0d10]" />
            </span>
            <span className="vinyl__shine pointer-events-none absolute inset-0 rounded-full" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
