'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import CountUp from '@/components/ui/CountUp';
import type { GitHubData } from '@/lib/github';
import type { LeetCodeData } from '@/lib/leetcode';

const easing = [0.16, 1, 0.3, 1] as const;

interface Tile {
  icon: string;
  name: string;
  big: number;
  bigLabel: string;
  stats: { value: number; label: string; color?: string }[];
  rgb: string;
}

export default function CodingActivityStrip({ github, leetcode }: { github: GitHubData | null; leetcode: LeetCodeData | null }) {
  const tiles: Tile[] = [];
  if (github) {
    tiles.push({
      icon: '/github.svg',
      name: 'GitHub',
      big: github.contributionsLastYear,
      bigLabel: 'contributions this year',
      stats: [
        { value: github.repos, label: 'repos' },
        { value: github.stars, label: 'stars' },
      ],
      rgb: '74,222,128',
    });
  }
  if (leetcode) {
    tiles.push({
      icon: '/leetcode.svg',
      name: 'LeetCode',
      big: leetcode.solved.all,
      bigLabel: 'problems solved',
      stats: [
        { value: leetcode.solved.easy, label: 'easy', color: '#2dd4bf' },
        { value: leetcode.solved.medium, label: 'medium', color: '#fbbf24' },
        { value: leetcode.solved.hard, label: 'hard', color: '#f43f5e' },
      ],
      rgb: '251,191,36',
    });
  }
  if (tiles.length === 0) return null;

  return (
    <section className="relative w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24 py-12 md:py-16">
      <div className="flex items-end justify-between gap-4 mb-5">
        <h2 className="text-xs tracking-[0.2em] uppercase text-white/45">Coding activity</h2>
        <Link href="/about#coding-activity" className="text-sm text-white/55 hover:text-white transition-colors whitespace-nowrap">
          See full activity →
        </Link>
      </div>

      <div className={`grid gap-4 ${tiles.length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {tiles.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: easing, delay: i * 0.08 }}
          >
            <Link
              href="/about#coding-activity"
              className="group relative block overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.04]"
            >
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[70px] opacity-15 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                style={{ background: `rgb(${t.rgb})` }}
              />
              {/* Large faded logo watermark */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.icon}
                alt=""
                aria-hidden="true"
                width={128}
                height={128}
                className="absolute -bottom-6 -right-5 w-32 h-32 invert opacity-[0.06] -rotate-12 pointer-events-none transition-all duration-500 group-hover:opacity-[0.11] group-hover:-rotate-6 group-hover:scale-105"
              />
              <div className="relative flex items-center gap-2 mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.icon} alt="" width={16} height={16} className="w-4 h-4 invert opacity-80" />
                <span className="text-sm font-medium text-white/80">{t.name}</span>
                <span className="ml-auto text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5 transition-all duration-300">→</span>
              </div>
              <div className="relative flex items-end justify-between gap-4">
                <div>
                  <p className="text-3xl font-bold tracking-[-0.04em] text-white leading-none"><CountUp value={t.big} /></p>
                  <p className="text-xs text-white/50 mt-1.5">{t.bigLabel}</p>
                </div>
                <div className="flex gap-4 text-right">
                  {t.stats.map((s) => (
                    <div key={s.label}>
                      <p className="text-sm font-semibold" style={{ color: s.color ?? '#fff' }}><CountUp value={s.value} /></p>
                      <p className="text-[10px] text-white/40">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
