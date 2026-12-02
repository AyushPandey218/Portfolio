'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';
import GlassTooltip from '@/components/ui/GlassTooltip';
import DotLogo from '@/components/ui/DotLogo';

const easing = [0.16, 1, 0.3, 1] as const;

const footerLinks = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
  { label: 'Resume', href: site.resume, download: site.resumeFileName },
];

export default function Footer() {

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      const hash = href.substring(1); // '#hero', '#projects'
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.footer
      id="footer"
      className="relative py-16 md:py-32 overflow-hidden scroll-mt-28 md:scroll-mt-36"
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: easing }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 lg:px-24">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easing }}
        >
          {/* slow-moving colour behind the glass */}
          <div aria-hidden="true" className="footer-aurora pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-[28px]">
            <span className="footer-aurora__blob footer-aurora__blob--a" />
            <span className="footer-aurora__blob footer-aurora__blob--b" />
            <span className="footer-aurora__blob footer-aurora__blob--c" />
          </div>
          <LiquidGlass bezel={26} strength={56} className="rounded-[28px] border border-white/[0.1] bg-[#0b0d10]/35 p-7 sm:p-10 md:p-14 shadow-2xl shadow-black/50">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            {/* Left: Name */}
            <div>
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                AYUSH
                <br />
                PANDEY.
              </h3>
              <DotLogo className="mt-8 h-[88px] w-[200px] sm:h-[104px] sm:w-[236px] cursor-crosshair" />
            </div>

            {/* Right: Links */}
            <div className="grid grid-cols-2 gap-10">
              {/* Explore */}
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-5">
                  Explore
                </p>
                <ul className="space-y-1">
                  {footerLinks.map((link) => (
                    <li key={link.label}>
                      {'download' in link ? (
                        <a
                          href={link.href}
                          download={link.download}
                          className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={(e) => handleClick(e, link.href)}
                          className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect */}
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-white/45 mb-5">
                  Connect
                </p>
                <ul className="space-y-1">
                  <li>
                    <GlassTooltip side="right" label={site.email}>
                      <a
                        href={`mailto:${site.email}`}
                        className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        Email
                      </a>
                    </GlassTooltip>
                  </li>
                  <li>
                    <GlassTooltip side="right" label={'@' + site.github.split('/').pop()}>
                      <a
                        href={site.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        GitHub
                      </a>
                    </GlassTooltip>
                  </li>
                  <li>
                    <GlassTooltip side="right" label={'in/' + site.linkedin.split('/').pop()}>
                      <a
                        href={site.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        LinkedIn
                      </a>
                    </GlassTooltip>
                  </li>
                  <li>
                    <GlassTooltip side="right" label={'@' + site.instagram.split('/').pop()}>
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        Instagram
                      </a>
                    </GlassTooltip>
                  </li>
                  {site.buyMeACoffee && (
                    <li>
                      <a
                        href={site.buyMeACoffee}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/buymeacoffee.svg" alt="" width={12} height={12} className="w-3 h-3 invert opacity-70" />
                        Buy me a coffee
                      </a>
                    </li>
                  )}
                  {site.wisePayLink && (
                    <li>
                      <a
                        href={site.wisePayLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 py-1.5 text-sm text-white/60 hover:text-white transition-all duration-300"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/wise.svg" alt="" width={12} height={12} className="w-3 h-3 invert opacity-70" />
                        Send {site.wisePayLabel} via Wise
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
          </LiquidGlass>
        </motion.div>

        {/* Copyright */}
        <p className="mt-8 text-xs text-white/35 text-center">
          &copy; {new Date().getFullYear()} Ayush Pandey. Built with intention.
        </p>
      </div>
    </motion.footer>
  );
}
