import type { Metadata } from 'next';
import Link from 'next/link';
import NavBar from '@/components/sections/NavBar';
import BugHunt from '@/components/ui/BugHunt';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0d1b2a] blur-[150px] opacity-70" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#6b21a8] blur-[130px] opacity-20" />
        <div className="noise absolute inset-0 opacity-20" />
      </div>

      <NavBar />

      <section className="relative z-10 w-full max-w-3xl mx-auto px-6 pt-32 md:pt-40 pb-20 text-center">
        <p className="text-[clamp(5rem,20vw,10rem)] font-bold leading-none tracking-[-0.06em] bg-gradient-to-b from-white to-white/10 bg-clip-text text-transparent select-none">
          404
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-2 mb-3">This page got lost in the code.</h1>
        <p className="text-white/55 mb-8">
          The link might be broken, or the page moved. While you&apos;re here, squash a few bugs?
        </p>

        <BugHunt />

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <Link href="/" className="px-6 py-3 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-white/85 transition-colors">
            Back to home
          </Link>
          <Link
            href="/projects"
            className="px-6 py-3 rounded-full border border-white/20 bg-white/[0.03] text-sm font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            See my projects
          </Link>
        </div>
      </section>
    </main>
  );
}
