import { renderOgImage, ogSize, ogContentType } from '@/lib/og';

export const alt = 'What Ayush Pandey uses';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Uses',
    title: ['My setup.'],
    subtitle: 'i7-13700K · RTX 4060 · 32 GB DDR5 · VS Code · Figma · Blender',
    glow: '#14403a',
  });
}
