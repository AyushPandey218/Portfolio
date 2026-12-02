'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

const noop = () => () => {};
const isChromiumDesktop = () => /Chrome\/\d+/.test(navigator.userAgent) && !/Mobile/.test(navigator.userAgent);

/**
 * "Liquid glass" surface: the page behind it is refracted (bent) near the
 * edges like a real glass lens, with a soft specular rim.
 *
 * Uses an SVG displacement map as a backdrop-filter, which only Chromium
 * browsers (Chrome, Edge, Brave, Opera) support. Everywhere else it falls
 * back to the normal frosted blur.
 */
export default function LiquidGlass({
  children,
  className = '',
  as: Tag = 'div',
  bezel = 18, // px of curved edge that refracts
  strength = 48, // how far the edge bends the background
}: {
  children?: ReactNode;
  className?: string;
  as?: 'div' | 'span';
  bezel?: number;
  strength?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const id = `lg-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`;
  const supported = useSyncExternalStore(noop, isChromiumDesktop, () => false);
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(null);

  useEffect(() => {
    if (!supported || !ref.current) return;
    const el = ref.current;

    const build = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const r = Math.min(h / 2, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
      setMap({ url: displacementMap(w, h, r, bezel), w, h });
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [supported, bezel]);

  const active = supported && map;

  return (
    <>
      {active && (
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <filter
            id={id}
            x="0"
            y="0"
            width={map.w}
            height={map.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} preserveAspectRatio="none" result="map" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="soft" />
            <feDisplacementMap in="soft" in2="map" scale={strength} xChannelSelector="R" yChannelSelector="G" result="bent" />
            <feColorMatrix in="bent" type="saturate" values="1.5" />
          </filter>
        </svg>
      )}
      <Tag
        ref={ref as React.RefObject<never>}
        className={`relative ${className} ${active ? 'liquid-glass' : 'backdrop-blur-xl'}`}
        style={active ? { backdropFilter: `url(#${id})`, WebkitBackdropFilter: `url(#${id})` } : undefined}
      >
        {/* specular rim + top sheen */}
        <span aria-hidden="true" className="liquid-glass__shine" />
        {children}
      </Tag>
    </>
  );
}

/**
 * Displacement map for a rounded rectangle: neutral (no shift) in the middle,
 * pulling the background inward along the curved bezel, strongest at the rim.
 */
function displacementMap(w: number, h: number, r: number, bezel: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const hw = w / 2;
  const hh = h / 2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // signed distance to the rounded-rect edge (negative inside)
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const qx = Math.abs(px) - (hw - r);
      const qy = Math.abs(py) - (hh - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const outside = Math.hypot(ox, oy);
      const dist = outside + Math.min(Math.max(qx, qy), 0) - r;

      // inward normal
      let nx: number;
      let ny: number;
      if (qx > 0 && qy > 0) {
        nx = -ox / (outside || 1);
        ny = -oy / (outside || 1);
      } else if (qx > qy) {
        nx = -Math.sign(px);
        ny = 0;
      } else {
        nx = 0;
        ny = -Math.sign(py);
      }
      if (qx > 0 && qy <= 0) { nx = -Math.sign(px); ny = 0; }
      if (qy > 0 && qx <= 0) { nx = 0; ny = -Math.sign(py); }

      // lens profile: 0 in the flat middle, rising to 1 at the rim
      const t = Math.min(Math.max(1 + dist / bezel, 0), 1);
      const mag = t * t * t;

      const i = (y * w + x) * 4;
      d[i] = 128 + nx * mag * 127;
      d[i + 1] = 128 + ny * mag * 127;
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}
