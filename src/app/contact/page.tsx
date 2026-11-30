import type { Metadata } from 'next';
import NavBar from '@/components/sections/NavBar';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Ayush Pandey: send a message, email, or connect on GitHub and LinkedIn.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[900px] pointer-events-none z-0">
        <div className="absolute top-[360px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0d1b2a] blur-[150px] opacity-70 animate-ambient" />
        <div className="absolute top-[360px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#0f766e] blur-[120px] opacity-30 animate-ambient" />
        <div className="noise absolute inset-0 opacity-20" />
      </div>

      <NavBar />
      <div className="relative z-10 pt-16 md:pt-8">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
