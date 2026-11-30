import { renderOgImage, ogSize, ogContentType } from '@/lib/og';
import { projects } from '@/lib/projects';

export const alt = 'Projects by Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Projects',
    title: ["Things I've", 'built.'],
    subtitle: projects.map((p) => p.name).join(' · '),
    glow: '#2e1a4a',
  });
}
