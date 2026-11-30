import { renderOgImage, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Ayush Pandey contact card';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Contact card',
    title: ['Ayush Pandey'],
    subtitle: 'Full-stack developer · Save my contact, or find me on LinkedIn and GitHub.',
    glow: '#0f4a3a',
  });
}
