'use client';

import { useEffect, useState } from 'react';
import type { NowPlaying as Track } from '@/app/api/now-playing/route';
import { useLanyard } from '@/components/ui/DiscordStatus';

/**
 * What's playing on Spotify, from the site's /api/now-playing.
 * One shared poller for the whole page (checks every second while the tab is visible,
 * on focus, right after a song should end, and instantly when Discord reports a change).
 */
const store = {
  track: { playing: false } as Track,
  listeners: new Set<(t: Track) => void>(),
  timer: 0 as ReturnType<typeof setInterval> | 0,
  next: 0 as ReturnType<typeof setTimeout> | 0,
};

function load() {
  fetch('/api/now-playing')
    .then((r) => (r.ok ? r.json() : { playing: false }))
    .then((d: Track) => {
      // the browser's clock is the reference for the progress bar
      store.track = d.playing ? { ...d, fetchedAt: Date.now() } : d;
      store.listeners.forEach((fn) => fn(store.track));
      if (store.next) clearTimeout(store.next);
      if (d.playing && d.durationMs) store.next = setTimeout(load, Math.max(2000, d.durationMs - d.progressMs + 1500));
    })
    .catch(() => {});
}

function start() {
  load();
  store.timer = setInterval(() => document.visibilityState === 'visible' && load(), 1_000);
  window.addEventListener('focus', load);
}

function stop() {
  if (store.timer) clearInterval(store.timer);
  if (store.next) clearTimeout(store.next);
  store.timer = 0;
  store.next = 0;
  window.removeEventListener('focus', load);
}

export function useSpotify() {
  const [track, setTrack] = useState<Track>(store.track);

  useEffect(() => {
    store.listeners.add(setTrack);
    if (store.listeners.size === 1) start();
    else queueMicrotask(() => setTrack(store.track));
    return () => {
      store.listeners.delete(setTrack);
      if (store.listeners.size === 0) stop();
    };
  }, []);

  // Discord pushes song changes instantly; use that as a nudge to re-check Spotify right away.
  const presence = useLanyard();
  const discordSong = presence?.listening_to_spotify
    ? `${presence.spotify?.track_id}:${presence.spotify?.timestamps?.start}`
    : 'none';
  useEffect(() => {
    const t = setTimeout(load, 150);
    return () => clearTimeout(t);
  }, [discordSong]);

  return track;
}
