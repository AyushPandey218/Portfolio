'use client';

import { motion } from 'framer-motion';
import Heatmap from '@/components/ui/Heatmap';
import CountUp from '@/components/ui/CountUp';
import type { GitHubData } from '@/lib/github';

const easing = [0.16, 1, 0.3, 1] as const;

export default function GitHubStats({ data, eyebrow }: { data: GitHubData | null; eyebrow?: string }) {
  if (!data) return null;
  const profile = `https://github.com/${data.username}`;

  const stats = [
    { value: data.repos, label: 'public repos' },
    { value: data.stars, label: 'stars earned' },
    { value: data.followers, label: 'followers' },
  ];

  return (
    <section id="coding-activity" className="relative z-10 w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24 py-10 scroll-mt-24">
      <motion.div
        className="flex items-end justify-between gap-4 mb-5"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: easing }}
      >
        <div>
          {eyebrow && <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-2">{eyebrow}</p>}
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">GitHub</h2>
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
          <div className="space-y-5">
            <p className="text-3xl font-bold tracking-[-0.04em] text-white leading-none">
              <CountUp value={data.contributionsLastYear} />{' '}
              <span className="text-xs font-normal tracking-normal text-white/50">contributions</span>
            </p>
            <div className="flex gap-5 text-xs">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-semibold text-white"><CountUp value={s.value} /></p>
                  <p className="text-[10px] text-white/40">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <Heatmap
            calendar={data.calendar}
            rgb="74,222,128"
            unit="contribution"
            summary={<><span className="text-white font-semibold">{data.contributionsLastYear.toLocaleString('en-US')}</span> contributions in the last year</>}
          />
        </div>
      </motion.div>
    </section>
  );
}
