'use client';

import { toast } from '@/components/ui/Toaster';
import LiquidGlass from '@/components/ui/LiquidGlass';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download, FileText, Globe, Mail, Maximize2, Share2, UserPlus, X } from 'lucide-react';
import { site } from '@/lib/site';

const easing = [0.16, 1, 0.3, 1] as const;

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const links = [
  { label: 'Email', sub: site.email, href: `mailto:${site.email}`, icon: <Mail className="w-4 h-4" /> },
  { label: 'LinkedIn', sub: 'ayushpandey0618', href: site.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', sub: 'AyushPandey218', href: site.github, icon: <GitHubIcon /> },
  { label: 'Instagram', sub: 'ayush_wg218', href: site.instagram, icon: <InstagramIcon /> },
  { label: 'Portfolio', sub: 'ayushpandey.is-a.dev', href: '/', icon: <Globe className="w-4 h-4" /> },
  { label: 'Resume', sub: 'Download PDF', href: site.resume, icon: <FileText className="w-4 h-4" />, download: site.resumeFileName },
];

export default function CardView() {
  const [shared, setShared] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  // While the big QR is open: close on Esc, and keep the screen awake so it doesn't dim mid-scan.
  useEffect(() => {
    if (!qrOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setQrOpen(false);
    window.addEventListener('keydown', onKey);
    let lock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request('screen').then((l) => (lock = l)).catch(() => {});
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      lock?.release().catch(() => {});
      document.body.style.overflow = '';
    };
  }, [qrOpen]);

  const share = async () => {
    const url = `${window.location.origin}/card`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Ayush Pandey', text: 'Full-stack developer · contact card', url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast('Link copied to clipboard');
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      /* user closed the share sheet */
    }
  };

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden flex items-center justify-center px-4 py-10">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 28%, rgba(15,118,110,0.28) 0%, rgba(15,118,110,0) 42%), radial-gradient(circle at 50% 70%, rgba(13,27,42,0.9) 0%, rgba(13,27,42,0) 60%)',
        }}
      />

      <motion.div
        className="relative w-full max-w-sm"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: easing }}
      >
        <LiquidGlass bezel={22} strength={50} className="rounded-[28px] border border-white/[0.12] bg-white/[0.035] p-6 shadow-2xl shadow-black/60">
          {/* header */}
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <Image
                src="/avatar-1.jpg"
                alt="Ayush Pandey"
                width={96}
                height={96}
                priority
                className="w-24 h-24 rounded-full object-cover border-2 border-white/15"
              />
              {site.availability.open && (
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#9FE870] border-[3px] border-[#141619]" />
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Ayush Pandey</h1>
            <p className="text-sm text-white/60 mt-1">Full-stack developer · MCA (AI &amp; ML)</p>
            <p className="text-xs text-white/40 mt-1">🇮🇳 India</p>
            {site.availability.open && (
              <span className="avail-badge relative overflow-hidden mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#9FE870]/25 bg-[#9FE870]/[0.07] px-3 py-1 text-[11px] font-medium text-[#c9f5ad]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9FE870]" />
                {site.availability.text}
              </span>
            )}
          </div>

          {/* primary actions */}
          <div className="grid grid-cols-[1fr_auto] gap-2 mt-6">
            <a
              href="/ayush-pandey.vcf"
              download="Ayush Pandey.vcf"
              className="liquid-glass relative inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-[#0a0a0a] py-3.5 text-sm font-semibold hover:bg-white/85 transition-colors"
            >
              <span aria-hidden="true" className="liquid-glass__shine" />
              <UserPlus className="relative w-4 h-4" />
              <span className="relative">Save contact</span>
            </a>
            <button
              type="button"
              onClick={share}
              aria-label="Share this card"
              className="relative isolate inline-flex items-center justify-center w-12 rounded-2xl border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-colors"
            >
              <LiquidGlass as="span" bezel={12} strength={30} className="absolute inset-0 -z-10 rounded-2xl bg-white/[0.04]" />
              {shared ? <Check className="w-4 h-4 text-[#9FE870]" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
          {shared && <p className="text-center text-[11px] text-[#9FE870] mt-2">Link copied</p>}

          {/* links */}
          <ul className="mt-5 space-y-2">
            {links.map((l) => {
              const external = l.href.startsWith('http');
              const inner = (
                <>
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/75 group-hover:text-white transition-colors">
                    {l.icon}
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block text-sm font-medium text-white">{l.label}</span>
                    <span className="block text-xs text-white/45 truncate">{l.sub}</span>
                  </span>
                  {l.download ? (
                    <Download className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors" />
                  ) : (
                    <span className="text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5 transition-all">→</span>
                  )}
                </>
              );
              const cls =
                'group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 hover:border-white/[0.16] hover:bg-white/[0.05] transition-colors';
              return (
                <li key={l.label}>
                  {l.href === '/' ? (
                    <Link href="/" className={cls}>{inner}</Link>
                  ) : (
                    <a
                      href={l.href}
                      className={cls}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      download={l.download}
                    >
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* QR for someone standing next to you */}
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            aria-label="Show QR code full screen"
            className="group mt-6 w-full flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 text-left hover:border-white/[0.16] hover:bg-white/[0.05] transition-colors"
          >
            <span className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/card-qr.svg" alt="" width={96} height={96} className="w-24 h-24 rounded-xl bg-white p-1.5" />
              <span className="absolute -bottom-1.5 -right-1.5 flex items-center justify-center w-7 h-7 rounded-full bg-[#141619] border border-white/15 text-white/80 group-hover:text-white">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </span>
            <span>
              <span className="block text-sm font-semibold">Scan to open this card</span>
              <span className="block text-xs text-white/45 mt-1 leading-relaxed">Tap to show it big, so it&apos;s easy to scan.</span>
            </span>
          </button>
        </LiquidGlass>

        <p className="text-center text-[11px] text-white/30 mt-4">ayushpandey.is-a.dev/card</p>
      </motion.div>

      {/* Enlarged QR in the same style as the card */}
      <AnimatePresence>
        {qrOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="QR code to open my contact card"
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setQrOpen(false)}
          >
            <motion.div
              className="relative isolate w-full max-w-sm rounded-[28px] border border-white/[0.12] p-6 shadow-2xl shadow-black/70"
              initial={{ scale: 0.92, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: easing }}
              onClick={(e) => e.stopPropagation()}
            >
              <LiquidGlass bezel={22} strength={50} className="absolute inset-0 -z-10 rounded-[28px] bg-[#121417]/80" />
              <div
                className="pointer-events-none absolute inset-0 rounded-[28px]"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(15,118,110,0.22) 0%, rgba(15,118,110,0) 55%)' }}
              />

              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative flex items-center gap-3 mb-5">
                <Image src="/avatar-1.jpg" alt="" width={44} height={44} className="w-11 h-11 rounded-full object-cover border-2 border-white/15" />
                <div className="text-left">
                  <p className="text-base font-bold leading-tight">Ayush Pandey</p>
                  <p className="text-xs text-white/50">Full-stack developer</p>
                </div>
              </div>

              <div className="relative rounded-2xl bg-white p-4 shadow-[0_0_40px_rgba(159,232,112,0.12)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/card-qr.svg"
                  alt="QR code: ayushpandey.is-a.dev/card"
                  className="w-full aspect-square"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>

              <div className="relative mt-5 text-center">
                <p className="text-sm font-semibold">Scan with your phone camera</p>
                <p className="text-xs text-white/45 mt-1">Opens my card, where you can save my contact.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
