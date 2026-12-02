import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import LenisProvider from '@/components/providers/LenisProvider';
import SetupFab from '@/components/ui/SetupFab';
import NavBar from '@/components/sections/NavBar';
import Toaster from '@/components/ui/Toaster';
import PageTransitions from '@/components/ui/PageTransitions';
import NowPlaying from '@/components/ui/NowPlaying';
import ConsoleGreeting from '@/components/ui/ConsoleGreeting';
import { StatusWidget } from '@/components/ui/DiscordStatus';
import { site } from '@/lib/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const baseUrl = site.url;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Ayush Pandey | Full Stack Developer',
    template: '%s | Ayush Pandey',
  },
  description:
    'Full Stack Developer and MCA (AI & ML) student. I build web apps, desktop tools and AI-powered products with Next.js, TypeScript, React and Rust.',
  keywords: [
    'Ayush Pandey',
    'Full Stack Developer',
    'Next.js Developer',
    'TypeScript',
    'Web Development',
    'Software Engineer',
  ],
  authors: [{ name: 'Ayush Pandey' }],
  creator: 'Ayush Pandey',
  openGraph: {
    title: 'Ayush Pandey | Full Stack Developer',
    description:
      'Full Stack Developer. Building products that matter.',
    url: baseUrl,
    siteName: 'Ayush Pandey Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayush Pandey | Full Stack Developer',
    description:
      'Full Stack Developer. Building products that matter.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ayush Pandey',
  url: baseUrl,
  jobTitle: 'Full Stack Developer',
  knowsAbout: [
    'Full Stack Development',
    'Artificial Intelligence',
    'Next.js',
    'TypeScript',
    'React',
    'Node.js',
    'Rust',
  ],
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-black text-white antialiased selection:bg-accent/30 selection:text-white">
        <LenisProvider>
          <NavBar />
          {children}
          <SetupFab />
          <StatusWidget />
          <NowPlaying />
          <Toaster />
          <PageTransitions />
          <ConsoleGreeting />
        </LenisProvider>
      </body>
    </html>
  );
}
