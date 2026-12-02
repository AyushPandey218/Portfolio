import { renderOgImage, ogSize, ogContentType, Glass } from '@/lib/og';
import { site } from '@/lib/site';

export const alt = 'Contact Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

const row = (label: string, value: string, last = false) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 0',
      borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.1)',
    }}
  >
    <div style={{ display: 'flex', fontSize: 15, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>{label}</div>
    <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, marginTop: 4 }}>{value}</div>
  </div>
);

export default function Image() {
  return renderOgImage({
    eyebrow: 'Get in touch',
    title: ["Let's build", 'something.'],
    subtitle: 'Send a message, or find me on GitHub and LinkedIn.',
    glow: '#15803d',
    visual: (
      <Glass style={{ flexDirection: 'column', width: 420, padding: '18px 30px', marginBottom: 50 }}>
        {row('Email', site.email)}
        {row('LinkedIn', 'in/' + site.linkedin.split('/').pop())}
        {row('GitHub', '@' + site.github.split('/').pop(), true)}
      </Glass>
    ),
  });
}
