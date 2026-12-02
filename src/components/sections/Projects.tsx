'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Globe, Download } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';
import { featuredProjects as projects, projects as allProjects, type Project } from '@/lib/projects';


const easing = [0.16, 1, 0.3, 1] as const;

function TechList({ tech, accent }: { tech: string[]; accent: string }) {
  return (
    <div
      className="grid grid-cols-2 gap-1.5 max-w-[220px] ml-auto"
      style={{ '--project-accent': accent } as React.CSSProperties}
    >
      {tech.map((t) => (
        <span
          key={t}
          className="inline-flex items-center justify-center px-2 py-0.5 rounded-lg text-[10px] font-bold tracking-wider uppercase text-[#c8a882]/60 border border-[#c8a882]/20 bg-[#c8a882]/5 transition-all duration-300 group-hover:text-[var(--project-accent)] group-hover:border-[var(--project-accent)]/40 group-hover:bg-[var(--project-accent)]/10 group-hover:shadow-[0_0_8px_var(--project-accent)]/15 group-hover:scale-[1.03] text-center"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function MobileTechList({ tech, accent }: { tech: string[]; accent: string }) {
  return (
    <div
      className="flex flex-wrap gap-1.5 max-w-full justify-start mt-3"
      style={{ '--project-accent': accent } as React.CSSProperties}
    >
      {tech.map((t) => (
        <span
          key={t}
          className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase text-[var(--project-accent)] border border-[var(--project-accent)]/30 bg-[var(--project-accent)]/10 text-center"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  useEffect(() => {
    if (!activeProject) return;
    const handleClick = (e: MouseEvent) => {
      const card = cardRefs.current.get(activeProject);
      if (card && !card.contains(e.target as Node)) {
        setActiveProject(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [activeProject]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }, [mouseX, mouseY]);

  const handleMouseLeaveSection = useCallback(() => {
    setHoveredProject(null);
    mouseX.set(-999);
    mouseY.set(-999);
  }, [mouseX, mouseY]);

  return (
    <>
    <motion.section
      id="projects"
      className="relative py-20 md:py-40 overflow-hidden scroll-mt-28 md:scroll-mt-36"
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: easing }}
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeaveSection}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="mb-10">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: easing }}
          >
            Featured Projects
          </motion.h2>
        </div>

        {/* Project list */}
        <div>
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: easing, delay: i * 0.06 }}
              style={i < projects.length - 1 ? { borderBottom: '0.5px solid rgba(200, 168, 130, 0.35)' } : undefined}
              ref={(el) => { if (el) cardRefs.current.set(project.name, el); else cardRefs.current.delete(project.name); }}
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={activeProject === project.name}
                aria-label={`${project.name}: ${project.tip}. Show links`}
                className="block relative cursor-pointer select-none group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setActiveProject(activeProject === project.name ? null : project.name)}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(activeProject === project.name ? null : project.name);
                  }
                }}
              >
                  {/* Mobile Card Layout */}
                  <div className="relative rounded-xl px-2 py-8 md:hidden">
                    <div className="flex flex-col w-full gap-3" style={activeProject === project.name ? { filter: 'blur(4px)' } : undefined}>
                      <div>
                        <h3
                          className="text-[26px] font-semibold leading-tight"
                          style={{ color: project.accent }}
                        >
                          {project.name}
                        </h3>
                        <p className="text-[16px] mt-0.5 text-[#a1a1aa]">
                          {project.year}
                        </p>
                        <p className="text-sm text-[#a1a1aa]/80 mt-2 leading-relaxed">
                          {project.tip}
                        </p>
                      </div>
                      <MobileTechList tech={project.tech} accent={project.accent} />
                    </div>
                  </div>

                  {/* Desktop Card Layout */}
                  <div className="relative rounded-xl -mx-6 px-6 py-12 hidden md:block">
                    <div className="flex w-full" style={activeProject === project.name ? { filter: 'blur(4px)' } : undefined}>
                      {/* Left: name + year — slides right on hover */}
                      <motion.div
                        className="flex-1 max-w-[calc(100%-400px)]"
                        animate={{
                          x: hoveredProject?.name === project.name ? 100 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 30, mass: 0.8 }}
                      >
                        <h3
                          className="text-[30px] md:text-[38px] font-semibold leading-tight truncate"
                          style={{ color: project.accent }}
                        >
                          {project.name}
                        </h3>
                        <p className="text-[18px] mt-0.5 text-[#a1a1aa]">
                          {project.year}
                        </p>
                        <motion.p
                          className="text-base text-[#a1a1aa]/60 mt-1.5 leading-relaxed"
                          style={{
                            maxWidth: '360px',
                            whiteSpace: 'normal',
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                          }}
                          initial={false}
                          animate={{
                            y: hoveredProject?.name === project.name ? 0 : 8,
                            opacity: hoveredProject?.name === project.name ? 1 : 0,
                          }}
                          transition={{ duration: 0.35, ease: easing }}
                        >
                          {project.tip}
                        </motion.p>
                      </motion.div>

                      {/* Right: tech stack — slides left on hover */}
                      <motion.div
                        className="text-right shrink-0 ml-auto"
                        animate={{
                          x: hoveredProject?.name === project.name ? -100 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 30, mass: 0.8 }}
                      >
                        <TechList tech={project.tech} accent={project.accent} />
                      </motion.div>
                    </div>
                  </div>

                {/* Pill dialog popover */}
                <AnimatePresence>
                  {activeProject === project.name && (
                    <motion.div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] shadow-2xl"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.25, ease: easing }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-white/[0.1] hover:bg-white/[0.18] transition-colors"
                      >
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                        GitHub
                      </a>
                      <span className="text-white/[0.15] text-[8px]">|</span>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-white/[0.1] hover:bg-white/[0.18] transition-colors"
                      >
                        {project.linkType === 'download' ? (
                          <Download className="w-3 h-3" />
                        ) : (
                          <Globe className="w-3 h-3" />
                        )}
                        {project.linkType === 'download' ? 'Download' : 'Live'}
                      </a>
                      {site.buyMeACoffee && (
                        <>
                          <span className="text-white/[0.15] text-[8px]">|</span>
                          <a
                            href={site.buyMeACoffee}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#163300] bg-[#9FE870] hover:bg-[#b5f08f] transition-colors"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/buymeacoffee.svg" alt="" width={12} height={12} className="w-3 h-3" />
                            Support
                          </a>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/[0.03] text-sm font-medium text-white/80 hover:text-white hover:border-white/40 hover:bg-white/[0.06] transition-all duration-300"
          >
            View all {allProjects.length} projects
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </motion.section>

      {/* Glass tooltip that follows mouse — desktop only */}
      <div className="hidden md:block" aria-hidden="true">
      <motion.div
          className="z-50 pointer-events-none"
          style={{
            position: 'fixed',
            left: mouseX,
            top: mouseY,
            translate: '14px 10px',
            opacity: hoveredProject && !activeProject ? 1 : 0,
          }}
        >
          {hoveredProject?.image ? (
            <LiquidGlass
              bezel={14}
              strength={40}
              className="w-72 rounded-2xl overflow-hidden border border-white/[0.12] bg-black/35 p-1.5 shadow-2xl shadow-black/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <Image src={hoveredProject.image} alt="" fill sizes="288px" className="object-cover" />
              </div>
              <p className="px-1.5 pt-1.5 pb-0.5 text-[10px] font-medium text-white/60">click for links</p>
            </LiquidGlass>
          ) : (
            <LiquidGlass
              bezel={9}
              strength={26}
              className="px-3 py-1.5 rounded-2xl bg-black/30 border border-white/[0.1] shadow-lg shadow-black/20"
            >
              <span className="text-[10px] font-medium text-white/60 whitespace-nowrap">click for links</span>
            </LiquidGlass>
          )}
        </motion.div>
      </div>
    </>
  );
}
