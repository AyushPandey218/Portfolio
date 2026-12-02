'use client';

import LiquidGlass from '@/components/ui/LiquidGlass';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Tiny 3D PC cabinet (pure CSS) floating in the corner; opens the /uses page. */
export default function SetupFab() {
  const pathname = usePathname();
  if (pathname === '/uses' || pathname === '/card') return null;

  const fans = (
    <>
      <span className="pc3d__fan" style={{ top: '18%' }} />
      <span className="pc3d__fan" style={{ top: '56%' }} />
    </>
  );

  return (
    <Link href="/uses" aria-label="See my setup" className="setup-fab group fixed bottom-5 left-5 z-40 flex items-center">
      <span className="pc3d-stage" aria-hidden="true">
        <span className="pc3d">
          <span className="pc3d__face pc3d__front">
            <span className="pc3d__vent" />
            <span className="pc3d__led" />
          </span>
          <span className="pc3d__face pc3d__back" />
          <span className="pc3d__face pc3d__side pc3d__left">{fans}</span>
          <span className="pc3d__face pc3d__side pc3d__right">{fans}</span>
          <span className="pc3d__face pc3d__top" />
          <span className="pc3d__face pc3d__bottom" />
        </span>
        <span className="pc3d__shadow" />
      </span>
      <LiquidGlass
        as="span"
        bezel={9}
        strength={28}
        className="pointer-events-none ml-1 rounded-full border border-white/[0.1] bg-[#0f1115]/55 px-3 py-1.5 text-xs font-medium text-white/85 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 whitespace-nowrap"
      >
        My setup
      </LiquidGlass>
    </Link>
  );
}
