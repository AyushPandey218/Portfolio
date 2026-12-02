import { renderOgImage, ogSize, ogContentType, img, AvatarRing } from '@/lib/og';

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
      <div style={{ display: 'flex', marginBottom: 40 }}>
        <AvatarRing src={avatar} size={290} />
      </div>
    ),
  });
}
