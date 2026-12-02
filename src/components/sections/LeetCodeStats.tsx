'use client';

import { motion } from 'framer-motion';
import Heatmap from '@/components/ui/Heatmap';
import CountUp from '@/components/ui/CountUp';
import type { LeetCodeData } from '@/lib/leetcode';

const easing = [0.16, 1, 0.3, 1] as const;

const levels = [
  { key: 'easy', label: 'Easy', color: '#2dd4bf' },
  { key: 'medium', label: 'Medium', color: '#fbbf24' },
  { key: 'hard', label: 'Hard', color: '#f43f5e' },
] as const;

/** Single progress ring: solved / total for one difficulty. */
function ProgressRing({ solved, total, color, label, delay }: { solved: number; total: number; color: string; label: string; delay: number }) {
  const size = 52;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  // Solved counts are tiny next to LeetCode's totals, so show at least a visible sliver.
  const pct = Math.min(Math.max(solved / (total || 1), 0.04), 1);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${color}99)` }}
            initial={{ strokeDasharray: `0 ${c}` }}
            whileInView={{ strokeDasharray: `${pct * c} ${c}` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: easing, delay }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <CountUp value={solved} className="text-sm font-bold text-white" />
        </div>
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-[0.12em]" style={{ color }}>
        {label}
      </span>
    </div>
  );
}

export default function LeetCodeStats({ data, eyebrow }: { data: LeetCodeData | null; eyebrow?: string }) {
  if (!data) return null;

  const profile = `https://leetcode.com/u/${data.username}/`;
  const yearSubmissions = Object.values(data.calendar).reduce((a, b) => a + b, 0);

  return (
    <section id={eyebrow ? 'coding-activity' : undefined} className="relative z-10 w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24 py-10 scroll-mt-24">
      <motion.div
        className="flex items-end justify-between gap-4 mb-5"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: easing }}
      >
        <div>
          {eyebrow && <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-2">{eyebrow}</p>}
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">LeetCode</h2>
        </div>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-white/55 hover:text-white transition-colors whitespace-nowrap"
        >
          @{data.username} →
        </a>
      </motion.div>

      <motion.div
        className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 md:p-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: easing, delay: 0.1 }}
      >
        <div className="grid lg:grid-cols-[220px_1fr] gap-6 lg:gap-8 items-center">
        {/* Left: difficulty ring + legend + quick stats */}
        <div className="space-y-5">
          <div>
            <p className="text-3xl font-bold tracking-[-0.04em] text-white leading-none">
              <CountUp value={data.solved.all} /> <span className="text-xs font-normal tracking-normal text-white/50">problems solved</span>
            </p>
          </div>


          <div className="flex gap-5 text-xs">
            {data.ranking && (
              <div>
                <p className="font-semibold text-white"><CountUp value={data.ranking} prefix="#" duration={1.8} /></p>
                <p className="text-[10px] text-white/40">global rank</p>
              </div>
            )}
            <div>
              <p className="font-semibold text-white"><CountUp value={data.activeDays} /></p>
              <p className="text-[10px] text-white/40">active days</p>
            </div>
            <div>
              <p className="font-semibold text-white"><CountUp value={data.streak} /></p>
              <p className="text-[10px] text-white/40">best streak</p>
            </div>
          </div>

          <div className="flex gap-3.5">
            {levels.map(({ key, label, color }, i) => (
              <ProgressRing
                key={key}
                solved={data.solved[key]}
                total={data.totals[key]}
                color={color}
                label={label}
                delay={0.15 + i * 0.12}
              />
            ))}
          </div>
        </div>

        {/* Right: heatmap */}
        <Heatmap
          calendar={data.calendar}
          rgb="45,212,191"
          unit="submission"
          summary={<><span className="text-white font-semibold">{yearSubmissions}</span> submissions in the last year</>}
        />
        </div>
      </motion.div>
    </section>
  );
}
