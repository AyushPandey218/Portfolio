import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

/** Shared look for every page's link-preview image. */
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
  footer,
  glow = '#0f3b3a',
}: {
  eyebrow: string;
  title: string[];
  subtitle: string;
  footer?: string;
  glow?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: `radial-gradient(circle at 70% 40%, ${glow} 0%, #0d1b2a 38%, #0a0a0a 75%)`,
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: 'rgba(255,255,255,0.6)' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: '#ffffff',
              color: '#0a0a0a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            AP
          </div>
          Ayush Pandey
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, letterSpacing: 6, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>
            {eyebrow}
          </div>
          {title.map((line, i) => (
            <div
              key={line}
              style={{
                fontSize: 96,
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.02,
                color: i === title.length - 1 && title.length > 1 ? 'rgba(255,255,255,0.65)' : '#ffffff',
              }}
            >
              {line}
            </div>
          ))}
          <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.6)', marginTop: 26, maxWidth: 900 }}>{subtitle}</div>
        </div>

        <div style={{ display: 'flex', fontSize: 22, color: 'rgba(255,255,255,0.4)' }}>{footer ?? 'Full-stack developer · India'}</div>
      </div>
    ),
    ogSize,
  );
}
