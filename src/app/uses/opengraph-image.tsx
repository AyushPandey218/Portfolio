import { renderOgImage, ogSize, ogContentType, Glass } from '@/lib/og';

export const alt = "Ayush Pandey's setup";
export const size = ogSize;
export const contentType = ogContentType;

const specs: [string, string][] = [
  ['CPU', 'Intel i7-13700K'],
  ['GPU', 'RTX 4060'],
  ['Board', 'MSI PRO Z790-P WIFI'],
  ['Editor', 'VS Code'],
];

export default function Image() {
  return renderOgImage({
    eyebrow: 'Uses',
    title: ['My setup.'],
    subtitle: 'The hardware and apps I build with every day.',
    glow: '#0e7490',
    glow2: '#16a34a',
    visual: (
      <Glass style={{ flexDirection: 'column', width: 420, padding: '14px 30px', marginBottom: 50 }}>
        {specs.map(([k, v], i) => (
          <div
            key={k}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 0',
              borderBottom: i === specs.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ display: 'flex', fontSize: 16, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>{k}</div>
            <div style={{ display: 'flex', fontSize: 23, fontWeight: 700 }}>{v}</div>
          </div>
        ))}
      </Glass>
    ),
  });
}
