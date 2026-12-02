import { renderOgImage, ogSize, ogContentType, img, Glass } from '@/lib/og';

export const alt = 'Ayush Pandey contact card';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const avatar = await img('public/avatar-1.jpg');
  return renderOgImage({
    eyebrow: 'Contact card',
    title: ['Save my', 'contact.'],
    subtitle: 'Phone, email, LinkedIn and GitHub in one tap.',
    glow: '#0f766e',
    visual: (
      <Glass style={{ flexDirection: 'column', alignItems: 'center', width: 360, padding: '34px 30px 30px', marginBottom: 40, transform: 'rotate(-3deg)' }}>
        { }
        <img src={avatar} width={112} height={112} style={{ borderRadius: 999, border: '3px solid rgba(255,255,255,0.2)', objectFit: 'cover' }} alt="" />
        <div style={{ display: 'flex', fontSize: 32, fontWeight: 800, marginTop: 16, letterSpacing: '-0.02em' }}>Ayush Pandey</div>
        <div style={{ display: 'flex', fontSize: 18, fontWeight: 500, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>Full-stack developer</div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            marginTop: 22,
            padding: '14px 0',
            borderRadius: 16,
            background: '#ffffff',
            color: '#08090b',
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          Save contact
        </div>
      </Glass>
    ),
  });
}
