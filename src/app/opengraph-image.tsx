import { renderOgImage, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Ayush Pandey, Full Stack Developer';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Portfolio',
    title: ['FULLSTACK', 'DEVELOPER'],
    subtitle: 'Next.js · TypeScript · React · Rust · AI',
  });
}
