import type { Metadata } from 'next';
import NavBar from '@/components/sections/NavBar';
import Footer from '@/components/sections/Footer';
import Support from '@/components/sections/Support';
import SectionDivider from '@/components/ui/SectionDivider';
import ProjectsGrid from './ProjectsGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Ayush Pandey: FlowDeck, CodeQuest, Swift Speak, ResuMate, Lexis and Verbo. Desktop apps, web platforms and games built with Rust, React and TypeScript.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[800px] pointer-events-none z-0">
        <div className="absolute top-[300px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0d1b2a] blur-[150px] opacity-70 animate-ambient" />
        <div className="absolute top-[300px] left-1/3 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[120px] animate-ambient" />
        <div className="noise absolute inset-0 opacity-20" />
      </div>

      <NavBar />

      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pt-36 md:pt-44 pb-12">
        <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-4">Things I&apos;ve built</p>
        <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] mb-5">Projects</h1>
        <p className="text-base md:text-lg text-white/55 max-w-2xl leading-relaxed">
          Desktop apps, web platforms and games, from local AI tools in Rust to real-time web apps. Most are open
          source, so you can read the code or download and try them.
        </p>
      </section>

      <ProjectsGrid />

      <SectionDivider />
      <Support />
      <SectionDivider />
      <Footer />
    </main>
  );
}
