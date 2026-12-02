import { renderOgImage, ogSize, ogContentType, img, AvatarRing, Glass } from '@/lib/og';

export const alt = 'Ayush Pandey, Full Stack Developer';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const avatar = await img('public/avatar-1.jpg');
  return renderOgImage({
    eyebrow: 'Portfolio',
    title: ['Full-stack', 'developer.'],
    subtitle: 'Next.js · TypeScript · React · Rust · AI',
    visual: (
      <div style={{ display: 'flex', position: 'relative', marginBottom: 40 }}>
        <AvatarRing src={avatar} size={290} />
        <Glass style={{ position: 'absolute', left: 58, bottom: -30, padding: '12px 22px', alignItems: 'center', gap: 10, borderRadius: 999, background: 'rgba(12,14,18,0.85)' }}>
          <div style={{ display: 'flex', width: 9, height: 9, borderRadius: 999, background: '#9FE870', boxShadow: '0 0 10px #9FE870' }} />
          <div style={{ display: 'flex', fontSize: 21, fontWeight: 700 }}>Building with AI</div>
        </Glass>
      </div>
    ),
  });
}
