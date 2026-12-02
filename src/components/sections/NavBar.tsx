'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';
import Magnetic from '@/components/ui/Magnetic';

const navItems = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const ease = [0.16, 1, 0.3, 1] as const;

function CoffeeIcon() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/buymeacoffee.svg" alt="" width={14} height={14} className="w-3.5 h-3.5 shrink-0 min-w-3.5" />;
}

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close the mobile menu whenever the page changes.
  if (menuOpen && openedAt !== pathname) setMenuOpen(false);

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

  // Esc closes the menu; lock page scroll while it's open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    if (href.startsWith('/#')) {
      const hash = href.substring(1); // '#hero', '#projects', '#footer'
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isActive = useCallback(
    (item: (typeof navItems)[number]) => {
      if (!item.href.startsWith('/#')) return pathname === item.href;
      return pathname === '/' && item.label === 'Home';
    },
    [pathname],
  );

  // Active pill: measured from the active link and animated sideways only,
  // so it never drifts up/down when the page scroll resets on navigation.
  const links = useRef(new Map<string, HTMLAnchorElement>());
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const measure = useCallback(() => {
    const active = navItems.find(isActive);
    const el = active && links.current.get(active.label);
    setPill(el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null);
  }, [isActive]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const current = navItems.find(isActive)?.label ?? (pathname === '/uses' ? 'Uses' : 'Menu');

  // The navbar lives in the root layout, so it stays put while pages change.
  // The business card is a standalone page without it.
  if (pathname === '/card') return null;

  return (
    <>
      <motion.nav
        className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50"
        initial={{ opacity: 0, y: -20, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.15 }}
        aria-label="Main"
      >
        {/* Desktop / tablet: full pill */}
        <LiquidGlass className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0b0d10]/35 border border-white/[0.1]">
          {pill && (
            <motion.span
              aria-hidden="true"
              className="absolute left-0 top-0 rounded-full border border-white/[0.15] bg-white/[0.06]"
              initial={false}
              animate={{ x: pill.x, y: pill.y, width: pill.w, height: pill.h, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            />
          )}
          {navItems.map((item) => (
            <Link
              key={item.label}
              ref={(el) => {
                if (el) links.current.set(item.label, el);
                else links.current.delete(item.label);
              }}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              aria-current={isActive(item) ? 'page' : undefined}
              className={`relative px-5 py-2 text-sm rounded-full whitespace-nowrap transition-colors duration-300 ${
                isActive(item) ? 'text-white' : 'text-white/40 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          {site.buyMeACoffee && (
            <Magnetic strength={0.25} range={40} className="ml-1">
              <a
                href={site.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Support me on Buy Me a Coffee (opens in a new tab)"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap bg-[#9FE870] text-[#163300] hover:bg-[#b5f08f] shadow-[0_0_20px_rgba(159,232,112,0.25)] transition-colors duration-300"
              >
                <CoffeeIcon />
                Support me
              </a>
            </Magnetic>
          )}
        </LiquidGlass>

        {/* Phones: compact glass pill with a menu button */}
        <div className="relative sm:hidden flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#0b0d10]/55 backdrop-blur-xl p-1 pl-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] liquid-glass">
          <span className="liquid-glass__shine" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current}
              className="relative mr-2 text-sm font-medium text-white"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {current}
            </motion.span>
          </AnimatePresence>
          {site.buyMeACoffee && (
            <a
              href={site.buyMeACoffee}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Support me on Buy Me a Coffee (opens in a new tab)"
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#9FE870]"
            >
              <CoffeeIcon />
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setOpenedAt(pathname);
              setMenuOpen((o) => !o);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Phones: full-screen glass menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="sm:hidden fixed inset-0 z-[45] flex flex-col justify-center bg-black/55 backdrop-blur-2xl px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.ul
              className="space-y-2"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } }, hidden: {} }}
            >
              {[...navItems, { label: 'Uses', href: '/uses' }].map((item) => {
                const active = item.href === '/uses' ? pathname === '/uses' : isActive(item);
                return (
                  <motion.li
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
                      show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease } },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClick(e, item.href);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between border-b border-white/[0.08] py-4 text-4xl font-bold tracking-tight ${
                        active ? 'text-white' : 'text-white/45'
                      }`}
                    >
                      {item.label}
                      {active && <span className="h-2 w-2 rounded-full bg-[#9FE870]" />}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
            {site.buyMeACoffee && (
              <motion.a
                href={site.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-10 inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#9FE870] px-6 py-3 text-sm font-semibold text-[#163300]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5, ease } }}
                exit={{ opacity: 0 }}
              >
                <CoffeeIcon />
                Support me
              </motion.a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
