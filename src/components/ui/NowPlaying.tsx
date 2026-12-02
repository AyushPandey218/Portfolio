'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import type { NowPlaying as Track } from '@/app/api/now-playing/route';
import LiquidGlass from '@/components/ui/LiquidGlass';

/** Asks the site's /api/now-playing (which asks ListenBrainz) every 4s while the tab is visible, and when it regains focus. */
function useSpotify() {
  const [track, setTrack] = useState<Track>({ playing: false });
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch('/api/now-playing')
        .then((r) => (r.ok ? r.json() : { playing: false }))
        .then((d: Track) => {
          if (!alive) return;
          setTrack(d);
        })
        .catch(() => {});
    load();
    const t = setInterval(() => document.visibilityState === 'visible' && load(), 4_000);
    window.addEventListener('focus', load);
    return () => {
      alive = false;
      clearInterval(t);
      window.removeEventListener('focus', load);
    };
  }, []);
  return track;
}

/**
 * A spinning vinyl in the corner while you're listening (Spotify → ListenBrainz).
 * Hover or tap shows the song and artist. Hidden when nothing is playing.
 */
export default function NowPlaying() {
  const track = useSpotify();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const pointer = useRef('');

  const spotify = track.playing ? track : null;

  const show = !!spotify && pathname !== '/card';
  const href = spotify?.url ?? 'https://open.spotify.com';

  return (
    <AnimatePresence>
      {show && spotify && (
        <motion.div
          key="now-playing"
          className="fixed bottom-[84px] right-5 z-40 flex items-center justify-end"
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
                className="mr-2"
                initial={{ opacity: 0, x: 16, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              >
                <LiquidGlass
                  bezel={14}
                  strength={34}
                  className="flex w-[260px] items-center gap-3 rounded-2xl border border-white/[0.12] bg-[#0b0d10]/60 p-2.5 pr-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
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
                    <span className="mt-0.5 block truncate text-[13px] font-semibold text-white">{spotify.song}</span>
                    <span className="block truncate text-[11px] text-white/55">{spotify.artist}</span>
                    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
                      <span className="np-wave block h-full w-1/3 rounded-full bg-[#1ed760]" />
                    </span>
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
            onClick={() => (pointer.current === 'mouse' ? window.open(href, '_blank', 'noopener') : setOpen((o) => !o))}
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
