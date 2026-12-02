'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';

const navItems = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export default function NavBar() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/' && typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash) {
        const timer = setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 250); // slight delay to allow rendering and Lenis mount
        return () => clearTimeout(timer);
      }
    }
  }, [pathname]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      const hash = href.substring(1); // '#hero', '#projects', '#footer'
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isActive = (item: typeof navItems[number]) => {
    if (!item.href.startsWith('/#')) {
      return pathname === item.href;
    }
    return pathname === '/' && item.label === 'Home';
  };


  // The navbar lives in the root layout, so it stays put while pages change.
  // The business card is a standalone page without it.
  if (pathname === '/card') return null;

  return (
    <motion.nav
      className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: -20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      <LiquidGlass className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-1.5 rounded-full bg-[#0b0d10]/35 border border-white/[0.1] max-w-[calc(100vw-16px)]">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            aria-current={isActive(item) ? 'page' : undefined}
            className={`relative px-2.5 sm:px-5 py-2 text-[13px] sm:text-sm rounded-full whitespace-nowrap transition-colors duration-300 ${
              isActive(item) ? 'text-white' : 'text-white/40 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            {/* active pill glides between links when the page changes */}
            {isActive(item) && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-full border border-white/[0.15] bg-white/[0.06]"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{item.label}</span>
          </Link>
        ))}
        {site.buyMeACoffee && (
          <a
            href={site.buyMeACoffee}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Support me on Buy Me a Coffee (opens in a new tab)"
            className="ml-0.5 sm:ml-1 inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap bg-[#9FE870] text-[#163300] hover:bg-[#b5f08f] shadow-[0_0_20px_rgba(159,232,112,0.25)] transition-colors duration-300"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/buymeacoffee.svg" alt="" width={14} height={14} className="w-3.5 h-3.5 shrink-0 min-w-3.5" />
            <span className="hidden sm:inline">Support me</span>
          </a>
        )}
      </LiquidGlass>
    </motion.nav>
  );
}
