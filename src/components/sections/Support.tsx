'use client';

import { motion } from 'framer-motion';
import { site } from '@/lib/site';

const easing = [0.16, 1, 0.3, 1] as const;

export default function Support() {
  if (!site.buyMeACoffee && !site.wisePayLink) return null;

  return (
    <motion.section
      id="support"
      className="relative py-16 md:py-24 scroll-mt-28"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easing }}
    >
      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 rounded-3xl border border-white/[0.1] bg-white/[0.03] px-7 py-9 md:px-12 md:py-12">
          <div className="flex-1">
            <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-3">Support my work</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
              Found something useful? Help me keep building.
            </h2>
            <p className="text-sm md:text-base text-white/55 leading-relaxed max-w-xl">
              My projects are free and open source. Even the price of a chai ☕ helps cover hosting and new features.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            {site.buyMeACoffee && (
              <motion.a
                href={site.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#9FE870] text-[#163300] text-sm font-semibold shadow-[0_0_30px_rgba(159,232,112,0.2)]"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: easing }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/buymeacoffee.svg" alt="" width={14} height={14} className="w-4 h-4" />
                Buy me a coffee
              </motion.a>
            )}
            {site.wisePayLink && (
              <a
                href={site.wisePayLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/wise.svg" alt="" width={12} height={12} className="w-3 h-3 invert opacity-70" />
                <span className="underline underline-offset-4 decoration-white/20">
                  Or send {site.wisePayLabel} via Wise
                </span>
              </a>
            )}
            {site.wiseCustomLink && (
              <a
                href={site.wiseCustomLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-white/75 transition-colors duration-300"
              >
                Have Wise? Custom amount →
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
