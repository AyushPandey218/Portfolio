'use client';

import { useEffect, useState } from 'react';

const TZ = 'Asia/Kolkata';

function snapshot() {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  const hour = Number(now.toLocaleString('en-US', { timeZone: TZ, hour: 'numeric', hour12: false }));
  const awake = hour >= 8 && hour < 24;
  return { time, awake };
}

/** "5:48 PM in India · Probably awake". Rendered after mount to avoid server/client time mismatch. */
export default function LocalTimeBadge() {
  const [state, setState] = useState<ReturnType<typeof snapshot> | null>(null);

  useEffect(() => {
    const tick = () => setState(snapshot());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs text-white/65 min-h-[34px]"
      aria-live="polite"
    >
      {state ? (
        <>
          <span className="relative flex w-2 h-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${state.awake ? 'bg-[#9FE870]' : 'bg-indigo-400'}`}
            />
            <span className={`relative inline-flex w-2 h-2 rounded-full ${state.awake ? 'bg-[#9FE870]' : 'bg-indigo-400'}`} />
          </span>
          <span>
            <span className="text-white font-medium">{state.time}</span> in India 🇮🇳
          </span>
          <span className="text-white/25">·</span>
          <span>{state.awake ? 'Probably awake ☀️' : "Probably asleep 🌙 I'll reply in the morning"}</span>
        </>
      ) : (
        <span className="text-white/40">Based in India 🇮🇳</span>
      )}
    </div>
  );
}
