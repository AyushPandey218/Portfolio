'use client';

import TiltCard from '@/components/ui/TiltCard';
import ShimmerImage from '@/components/ui/ShimmerImage';
import { motion } from 'framer-motion';
import { Globe, Download } from 'lucide-react';
import { projects } from '@/lib/projects';

const easing = [0.16, 1, 0.3, 1] as const;

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/** Zigzag showcase: one project per row, screenshot alternating left/right. */
export default function ProjectsGrid() {
  return (
    <section className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 md:px-12 pb-16 md:pb-24">
      <div className="space-y-20 md:space-y-32">
        {projects.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <motion.article
              key={project.name}
              className="group grid md:grid-cols-[1.15fr_1fr] gap-8 md:gap-14 items-center"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: easing }}
            >
              {/* Screenshot */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name}`}
                className={`relative block ${flip ? 'md:order-2' : ''}`}
              >
                {/* accent glow behind the image */}
                <div
                  className="absolute -inset-6 rounded-[2rem] blur-3xl opacity-25 group-hover:opacity-45 transition-opacity duration-700 pointer-events-none"
                  style={{ background: project.accent }}
                />
<TiltCard className="relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.03] shadow-2xl shadow-black/60">
                  {project.image ? (
                    <ShimmerImage
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      fill
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold" style={{ color: project.accent }}>
                      {project.name}
                    </div>
                  )}
                </div>
                </TiltCard>
              </a>

              {/* Details */}
              <div className={flip ? 'md:order-1' : ''}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-semibold tabular-nums text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-px w-8 bg-white/15" />
                  <span className="text-xs text-white/45">
                    {project.kind} · {project.year}
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: project.accent }}>
                  {project.name}
                </h2>

                <p className="text-[15px] text-white/70 leading-relaxed mb-5">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-white/55 leading-relaxed">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.accent }} />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-7">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase border"
                      style={{ color: project.accent, borderColor: `${project.accent}4d`, background: `${project.accent}14` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-white/85 transition-colors"
                  >
                    {project.linkType === 'download' ? <Download className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                    {project.linkType === 'download' ? 'Download' : 'Live demo'}
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.03] text-sm font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <GitHubIcon />
                    Source code
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
