import { renderOgImage, ogSize, ogContentType, img, AvatarRing, Glass } from '@/lib/og';

export const alt = 'About Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

const chip = (text: string) => (
  <Glass style={{ padding: '12px 20px', borderRadius: 999 }}>
    <div style={{ display: 'flex', fontSize: 20, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>{text}</div>
  </Glass>
);

export default async function Image() {
  const avatar = await img('public/avatar-2.jpg');
  return renderOgImage({
    eyebrow: 'About',
    title: ["Hi, I'm Ayush."],
    subtitle: 'Full-stack developer and MCA (AI & ML) student. Ex-intern at FlyRank AI.',
    glow: '#0e7490',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, marginBottom: 40 }}>
        <AvatarRing src={avatar} size={250} />
        <div style={{ display: 'flex', gap: 12 }}>
          {chip('MCA · AI & ML')}
          {chip('Ex-FlyRank AI')}
        </div>
      </div>
    ),
  });
}
