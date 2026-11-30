'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import NavBar from '@/components/sections/NavBar';
import TechStack from '@/components/sections/TechStack';
import Footer from '@/components/sections/Footer';
import SectionDivider from '@/components/ui/SectionDivider';
import { site } from '@/lib/site';
import LeetCodeStats from '@/components/sections/LeetCodeStats';
import type { LeetCodeData } from '@/lib/leetcode';
import GitHubStats from '@/components/sections/GitHubStats';
import type { GitHubData } from '@/lib/github';
import type { ValorantRank } from '@/lib/valorant';
import DiscordStatus from '@/components/ui/DiscordStatus';

const easing = [0.16, 1, 0.3, 1] as const;

const funFacts = [
  { emoji: '🎮', title: 'Gamer', text: 'Valorant is my go-to' },
  { emoji: '⚽', title: 'Real Madrid fan', text: 'Hala Madrid!' },
  { emoji: '🧊', title: '3D in Blender', text: 'Scenes for fun' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: easing, delay: i * 0.08 } }),
};

export default function AboutContent({
  leetcode,
  github,
  valorant,
}: {
  leetcode: LeetCodeData | null;
  github: GitHubData | null;
  valorant: ValorantRank | null;
}) {

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Background glow behind the intro */}
      <div className="absolute inset-x-0 top-0 h-[900px] pointer-events-none z-0">
        <div className="absolute top-[320px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0d1b2a] blur-[150px] opacity-70 animate-ambient" />
        <div className="absolute top-[320px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#0f766e] blur-[120px] opacity-30 animate-ambient" />
        <div className="noise absolute inset-0 opacity-20" />
      </div>

      <NavBar />

      {/* Intro */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-12 pt-36 md:pt-44 pb-16 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex justify-center mb-8">
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/15 shadow-[0_0_60px_rgba(15,118,110,0.35)]">
            <Image src="/avatar-1.jpg" alt="Ayush Pandey" fill sizes="128px" className="object-cover" priority />
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-[clamp(2.5rem,9vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.05em] mb-5"
        >
          Hi, I&apos;m Ayush Pandey.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="text-sm md:text-base text-white/50 mb-10"
        >
          Full-stack developer · MCA (AI &amp; ML) student · Based in India
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="text-[17px] md:text-xl text-white/65 max-w-3xl mx-auto leading-[1.8] font-light"
        >
          I&apos;m passionate about building modern web applications, developer tools, and digital products. I enjoy
          turning ideas into polished experiences and working across the entire product journey, from concept and
          design to development and deployment. I&apos;m constantly exploring new technologies and pushing myself to
          create products that solve real problems and deliver great user experiences.
        </motion.p>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-12">
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Right now</p>
          <DiscordStatus className="mb-8" />
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Off the clock</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {funFacts.map((fact) => (
              <li
                key={fact.title}
                tabIndex={fact.title === 'Gamer' && valorant ? 0 : undefined}
                className="group flex items-center gap-3 w-full max-w-[260px] sm:w-[200px] rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-left hover:border-white/[0.18] hover:bg-white/[0.05] transition-colors duration-300"
              >
                {fact.title === 'Gamer' && valorant ? (
                  <span className="relative w-7 h-7 shrink-0" aria-hidden="true">
                    <span className="absolute inset-0 flex items-center justify-center text-2xl transition-all duration-300 group-hover:opacity-0 group-hover:scale-50 group-focus-within:opacity-0">
                      {fact.emoji}
                    </span>
                    {valorant.icon && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={valorant.icon}
                        alt=""
                        width={28}
                        height={28}
                        className="absolute inset-0 w-7 h-7 opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100"
                      />
                    )}
                  </span>
                ) : (
                  <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true">
                    {fact.emoji}
                  </span>
                )}
                <span>
                  <span className="block text-sm font-semibold text-white">{fact.title}</span>
                  {fact.title === 'Gamer' && valorant ? (
                    <span className="relative block h-4 min-w-[136px] text-xs">
                      <span className="absolute inset-0 whitespace-nowrap text-white/50 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2 group-focus-within:opacity-0">
                        {fact.text}
                      </span>
                      <span className="absolute inset-0 text-white/80 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 whitespace-nowrap">
                        Currently <span className="font-semibold text-white">{valorant.rank}</span>
                      </span>
                      <span className="sr-only">Current Valorant rank: {valorant.rank}</span>
                    </span>
                  ) : (
                    <span className="block text-xs text-white/50">{fact.text}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/uses"
            className="group mt-5 inline-flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors duration-300"
          >
            <span aria-hidden="true">🖥️</span>
            Curious about my setup? <span className="underline underline-offset-4 decoration-white/25 group-hover:decoration-white/70">See what I use</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
        </motion.div>
      </section>


      <GitHubStats data={github} eyebrow="Coding activity" />
      <LeetCodeStats data={leetcode} eyebrow={github ? undefined : 'Coding activity'} />

      <SectionDivider />

      <TechStack />

      <SectionDivider />

      {/* Call to action */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-28 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">See what I&apos;ve built.</h2>
        <p className="text-white/55 mb-10">Projects and experience are on the home page, or say hi on the contact page.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="px-6 py-3 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-white/85 transition-colors"
          >
            View projects
          </Link>
          <a
            href={site.resume}
            download={site.resumeFileName}
            className="px-6 py-3 rounded-full border border-white/20 bg-white/[0.03] text-sm font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            Download resume
          </a>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full border border-white/20 bg-white/[0.03] text-sm font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
