'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Download, Globe, X } from 'lucide-react';
import { site } from '@/lib/site';
import type { Project } from '@/lib/projects';
import LiquidGlass from '@/components/ui/LiquidGlass';
import ShimmerImage from '@/components/ui/ShimmerImage';

const easing = [0.16, 1, 0.3, 1] as const;

type LenisLike = { stop: () => void; start: () => void };

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/** Big glass panel with a project's screenshot, details and links, opened from the home page list. */
export default function ProjectQuickLook({ project, onClose }: { project: Project | null; onClose: () => void }) {
  // Esc to close, and freeze the page behind while open.
  useEffect(() => {
    if (!project) return;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="quick-look"
          className="fixed inset-0 z-[900] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} quick look`}
        >
          <motion.div
            className="relative w-full sm:max-w-3xl"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: easing }}
            onClick={(e) => e.stopPropagation()}
          >
            <LiquidGlass
              bezel={24}
              strength={52}
              className="max-h-[88vh] overflow-y-auto overscroll-contain rounded-t-[28px] sm:rounded-[28px] border border-white/[0.12] bg-[#0b0d10]/75 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
            >
              <div data-lenis-prevent className="relative">
                {/* accent glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
                  style={{ background: project.accent }}
                />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-white/80 hover:text-white hover:border-white/30 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                {project.image && (
                  <div className="relative p-3 pb-0">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08]">
                      <ShimmerImage src={project.image} alt={`${project.name} screenshot`} fill sizes="(min-width: 768px) 740px, 100vw" className="object-cover" />
                    </div>
                  </div>
                )}

                <div className="relative p-6 sm:p-8">
                  <p className="text-xs text-white/45">
                    {project.kind} · {project.year}
                  </p>
                  <h3 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: project.accent }}>
                    {project.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/70">{project.description}</p>

                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        className="flex gap-2.5 text-sm text-white/65"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: easing }}
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} />
                        {h}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: project.accent, borderColor: `${project.accent}55`, background: `${project.accent}14` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] hover:bg-white/85 transition-colors"
                    >
                      <span aria-hidden="true" className="liquid-glass__shine" />
                      {project.linkType === 'download' ? <Download className="relative h-4 w-4" /> : <Globe className="relative h-4 w-4" />}
                      <span className="relative">{project.linkType === 'download' ? 'Download' : 'Open live site'}</span>
                    </a>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/85 hover:text-white hover:border-white/30 transition-colors"
                    >
                      <GitHubIcon />
                      Source code
                    </a>
                    <Link
                      href="/projects"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm text-white/55 hover:text-white transition-colors"
                    >
                      All projects →
                    </Link>
                    {site.buyMeACoffee && (
                      <a
                        href={site.buyMeACoffee}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#9FE870] px-4 py-2.5 text-xs font-semibold text-[#163300] hover:bg-[#b5f08f] transition-colors"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/buymeacoffee.svg" alt="" width={12} height={12} className="h-3 w-3" />
                        Support
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </LiquidGlass>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
