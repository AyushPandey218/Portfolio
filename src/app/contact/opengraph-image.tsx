import { renderOgImage, ogSize, ogContentType, Glass } from '@/lib/og';

export const alt = 'Contact Ayush Pandey';
export const size = ogSize;
export const contentType = ogContentType;

const field = (text: string, tall = false) => (
  <div
    style={{
      display: 'flex',
      alignItems: tall ? 'flex-start' : 'center',
      height: tall ? 104 : 56,
      padding: tall ? '16px 20px' : '0 20px',
      borderRadius: 14,
      border: '1px solid rgba(255,255,255,0.12)',
      background: 'rgba(255,255,255,0.05)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      fontSize: 20,
      fontWeight: 500,
      color: 'rgba(255,255,255,0.4)',
    }}
  >
    {text}
  </div>
);

export default function Image() {
  return renderOgImage({
    eyebrow: 'Get in touch',
    title: ["Let's build", 'something.'],
    subtitle: 'Send me a message, or find me on GitHub and LinkedIn.',
    glow: '#15803d',
    visual: (
      <Glass style={{ flexDirection: 'column', gap: 12, width: 420, padding: 26, marginBottom: 50, transform: 'rotate(2deg)' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>{field('Your name')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>{field('Your email')}</div>
        </div>
        {field('What would you like to build?', true)}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}>
          <div
            style={{
              display: 'flex',
              padding: '14px 26px',
              borderRadius: 999,
              background: '#ffffff',
              color: '#08090b',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Send message
          </div>
        </div>
      </Glass>
    ),
  });
}
