import type { Metadata } from 'next';
import NavBar from '@/components/sections/NavBar';
import Footer from '@/components/sections/Footer';
import SectionDivider from '@/components/ui/SectionDivider';
import UsesList from './UsesList';

export const metadata: Metadata = {
  title: 'Uses',
  description: 'The hardware, desk setup and software Ayush Pandey uses every day to code, design and game.',
  alternates: { canonical: '/uses' },
};

export default function UsesPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[800px] pointer-events-none z-0">
        <div className="absolute top-[300px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0d1b2a] blur-[150px] opacity-70 animate-ambient" />
        <div className="absolute top-[260px] right-1/4 w-[380px] h-[380px] rounded-full bg-[#0f766e] blur-[120px] opacity-25 animate-ambient" />
        <div className="noise absolute inset-0 opacity-20" />
      </div>

      <NavBar />

      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pt-36 md:pt-44 pb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-4">My setup</p>
        <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] mb-5">Uses</h1>
        <p className="text-base md:text-lg text-white/55 max-w-2xl leading-relaxed">
          The hardware and software I use every day to build, design and game. People ask, so here it is.
        </p>
      </section>

      <UsesList />

      <SectionDivider />
      <Footer />
    </main>
  );
}
