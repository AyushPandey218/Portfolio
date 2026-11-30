'use client';

import { useEffect, useRef, useState } from 'react';

const ROUND_SECONDS = 15;
const BEST_KEY = 'bughunt-best';

type Phase = 'ready' | 'playing' | 'over';

function randomSpot() {
  return { x: 8 + Math.random() * 84, y: 12 + Math.random() * 76 };
}

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

/** Tiny 404 mini-game: click the bug before it scuttles away. */
export default function BugHunt() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [splat, setSplat] = useState<{ x: number; y: number; id: number } | null>(null);

  const scoreRef = useRef(0);
  const timeRef = useRef(ROUND_SECONDS);
  const hopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clockTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = () => {
    if (hopTimer.current) clearTimeout(hopTimer.current);
    if (clockTimer.current) clearInterval(clockTimer.current);
  };

  useEffect(() => clearTimers, []);

  // The bug hops on its own, faster as your score goes up.
  function scheduleHop() {
    if (hopTimer.current) clearTimeout(hopTimer.current);
    const delay = Math.max(1300 - scoreRef.current * 60, 520);
    hopTimer.current = setTimeout(() => {
      setPos(randomSpot());
      scheduleHop();
    }, delay);
  }

  function endGame() {
    clearTimers();
    setPhase('over');
    const previous = readBest();
    const final = scoreRef.current;
    if (final > previous) {
      try {
        localStorage.setItem(BEST_KEY, String(final));
      } catch {}
    }
    setNewBest(final > 0 && final > previous);
    setBest(Math.max(previous, final));
  }

  function start() {
    clearTimers();
    scoreRef.current = 0;
    timeRef.current = ROUND_SECONDS;
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setBest(readBest());
    setPos(randomSpot());
    setPhase('playing');
    scheduleHop();
    clockTimer.current = setInterval(() => {
      timeRef.current -= 1;
      setTimeLeft(timeRef.current);
      if (timeRef.current <= 0) endGame();
    }, 1000);
  }

  function squash() {
    if (phase !== 'playing') return;
    scoreRef.current += 1;
    setScore(scoreRef.current);
    setSplat({ ...pos, id: Date.now() });
    setPos(randomSpot());
    scheduleHop();
  }

  const score_ = score;

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-center justify-between text-xs text-white/55 mb-2 px-1">
        <span>
          Bugs squashed: <span className="text-white font-semibold tabular-nums">{score_}</span>
        </span>
        <span>
          {phase === 'playing' ? (
            <>
              Time: <span className="text-white font-semibold tabular-nums">{timeLeft}s</span>
            </>
          ) : (
            best !== null && (
              <>
                Best: <span className="text-white font-semibold tabular-nums">{best}</span>
              </>
            )
          )}
        </span>
      </div>

      <div className="relative h-56 md:h-64 rounded-2xl border border-white/[0.1] bg-white/[0.03] overflow-hidden select-none touch-manipulation">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {phase === 'playing' && (
          <button
            type="button"
            aria-label="Squash the bug"
            onPointerDown={squash}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl transition-[left,top] duration-200 ease-out cursor-crosshair active:scale-90 p-2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            🐛
          </button>
        )}

        {splat && phase === 'playing' && (
          <span
            key={splat.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl pointer-events-none animate-ping"
            style={{ left: `${splat.x}%`, top: `${splat.y}%`, animationIterationCount: 1 }}
            aria-hidden="true"
          >
            💥
          </span>
        )}

        {phase !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
            {phase === 'over' && (
              <p className="text-lg font-semibold">
                {score_ === 0 ? 'The bugs won this round 🐛' : `You squashed ${score_} bug${score_ === 1 ? '' : 's'}!`}
                {newBest && <span className="block text-sm text-[#9FE870] mt-1">New best score 🎉</span>}
              </p>
            )}
            {phase === 'ready' && (
              <p className="text-sm text-white/60">Click the bug as many times as you can in {ROUND_SECONDS} seconds.</p>
            )}
            <button
              type="button"
              onClick={start}
              className="px-5 py-2.5 rounded-full bg-[#9FE870] text-[#163300] text-sm font-semibold hover:bg-[#b5f08f] transition-colors"
            >
              {phase === 'ready' ? 'Start bug hunt' : 'Play again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
