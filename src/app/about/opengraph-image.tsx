import { renderOgImage, ogSize, ogContentType } from '@/lib/og';

export const alt = 'About Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'About',
    title: ["Hi, I'm Ayush."],
    subtitle: 'Full-stack developer and MCA (AI & ML) student. Ex-intern at FlyRank AI.',
    glow: '#123a4a',
  });
}
