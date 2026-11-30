import { renderOgImage, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Contact Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Get in touch',
    title: ["Let's build", 'something.'],
    subtitle: 'Send a message, or find me on GitHub and LinkedIn.',
    glow: '#0f4a3a',
  });
}
