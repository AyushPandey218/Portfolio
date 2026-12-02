import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const file = (p: string) => readFile(join(process.cwd(), p));

/** A local image as a data URL, so it's baked straight into the preview. */
export async function img(path: string, mime = 'image/jpeg') {
  return `data:${mime};base64,${(await file(path)).toString('base64')}`;
}

async function fonts() {
  const [m, b, x] = await Promise.all([
    file('src/assets/fonts/geist-sans-latin-500-normal.woff'),
    file('src/assets/fonts/geist-sans-latin-700-normal.woff'),
    file('src/assets/fonts/geist-sans-latin-800-normal.woff'),
  ]);
  return [
    { name: 'Geist', data: m, weight: 500 as const, style: 'normal' as const },
    { name: 'Geist', data: b, weight: 700 as const, style: 'normal' as const },
    { name: 'Geist', data: x, weight: 800 as const, style: 'normal' as const },
  ];
}

/** Glassy card, matching the site's liquid-glass look. */
export function Glass({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        display: 'flex',
        background: 'linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.03) 100%)',
        border: '1px solid rgba(255,255,255,0.16)',
        borderRadius: 28,
        boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.25)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Shared layout for every page's link-preview image: text on the left, a picture on the right. */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  visual,
  glow = '#0f766e',
  glow2 = '#4f46e5',
}: {
  eyebrow: string;
  title: string[];
  subtitle: string;
  visual?: ReactNode;
  glow?: string;
  glow2?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#08090b',
          color: '#ffffff',
          fontFamily: 'Geist',
          overflow: 'hidden',
        }}
      >
        {/* glows */}
        <div style={{ position: 'absolute', left: -160, top: -220, width: 760, height: 760, borderRadius: 999, background: `radial-gradient(circle, ${glow}66 0%, ${glow}00 65%)`, display: 'flex' }} />
        <div style={{ position: 'absolute', right: -200, bottom: -260, width: 860, height: 860, borderRadius: 999, background: `radial-gradient(circle, ${glow2}55 0%, ${glow2}00 65%)`, display: 'flex' }} />
        {/* faint grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* left: text */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: visual ? 640 : 1040, padding: '60px 0 56px 72px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 46,
                height: 46,
                borderRadius: 999,
                background: '#ffffff',
                color: '#08090b',
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              AP
            </div>
            <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>Ayush Pandey</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 20, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase', color: '#9FE870', marginBottom: 16 }}>
              {eyebrow}
            </div>
            {title.map((line, i) => (
              <div
                key={line}
                style={{
                  display: 'flex',
                  fontSize: 86,
                  fontWeight: 800,
                  letterSpacing: '-0.045em',
                  lineHeight: 0.98,
                  color: i === title.length - 1 && title.length > 1 ? 'rgba(255,255,255,0.55)' : '#ffffff',
                }}
              >
                {line}
              </div>
            ))}
            <div style={{ display: 'flex', fontSize: 27, fontWeight: 500, lineHeight: 1.35, color: 'rgba(255,255,255,0.62)', marginTop: 24, maxWidth: 560 }}>
              {subtitle}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {site.availability.open && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 18px',
                  borderRadius: 999,
                  border: '1px solid rgba(159,232,112,0.35)',
                  background: 'rgba(159,232,112,0.1)',
                  color: '#c9f5ad',
                  fontSize: 19,
                  fontWeight: 500,
                }}
              >
                <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 999, background: '#9FE870', boxShadow: '0 0 12px #9FE870' }} />
                {site.availability.text}
              </div>
            )}
          </div>
        </div>

        {/* right: picture */}
        {visual && (
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', position: 'relative' }}>{visual}</div>
        )}

        {/* url */}
        <div style={{ position: 'absolute', right: 56, bottom: 56, display: 'flex', fontSize: 20, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>
          ayushpandey.is-a.dev
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

/** Round photo with a gradient ring and a soft glow. */
export function AvatarRing({ src, size = 300 }: { src: string; size?: number }) {
  return (
    <div
      style={{
        display: 'flex',
        padding: 6,
        borderRadius: 999,
        background: 'linear-gradient(135deg, #9FE870 0%, #14b8a6 45%, #6366f1 100%)',
        boxShadow: '0 0 80px rgba(20,184,166,0.35)',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={size} height={size} style={{ borderRadius: 999, border: '6px solid #08090b', objectFit: 'cover' }} alt="" />
    </div>
  );
}
