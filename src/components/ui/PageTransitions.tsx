'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const LEAVE_MS = 220;

/**
 * Smoother page changes: when an internal link is clicked, the current page
 * fades and blurs out first, then the next page slides in (see .page-transition
 * in globals.css). Hash links on the same page, new-tab clicks, downloads and
 * external links are left alone.
 */
export default function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();

  // New page is in: drop the "leaving" state.
  useEffect(() => {
    document.documentElement.classList.remove('page-leaving');
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest('a');
      if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // Same page (incl. #section links): let the normal smooth scroll happen.
      if (url.pathname === location.pathname) return;
      // Files such as the resume PDF or the vCard.
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;

      e.preventDefault();
      document.documentElement.classList.add('page-leaving');
      clearTimeout(timer);
      timer = setTimeout(() => router.push(url.pathname + url.search + url.hash), LEAVE_MS);
    };

    // Capture phase so it runs before Next's own link handler.
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clearTimeout(timer);
    };
  }, [router]);

  return null;
}
