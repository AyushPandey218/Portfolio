import { renderOgImage, ogSize, ogContentType, img } from '@/lib/og';
import { projects } from '@/lib/projects';

export const alt = "Projects by Ayush Pandey";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const shots = await Promise.all(['flowdeck', 'codequest', 'swift-speak'].map((n) => img(`src/assets/og/${n}.jpg`)));
  const frame = (src: string, style: React.CSSProperties) => (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        padding: 8,
        borderRadius: 22,
        background: 'linear-gradient(160deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
        ...style,
      }}
    >
      { }
      <img src={src} width={384} height={240} style={{ borderRadius: 15, objectFit: 'cover' }} alt="" />
    </div>
  );
  return renderOgImage({
    eyebrow: `${projects.length} projects`,
    title: ["Things I've", 'built.'],
    subtitle: projects.slice(0, 4).map((p) => p.name).join(' · ') + ' and more',
    glow: '#7c3aed',
    glow2: '#0ea5e9',
    visual: (
      <div style={{ display: 'flex', position: 'relative', width: 520, height: 520, marginBottom: 60 }}>
        {frame(shots[2], { left: 70, top: 30, transform: 'rotate(8deg)' })}
        {frame(shots[1], { left: 10, top: 145, transform: 'rotate(-6deg)' })}
        {frame(shots[0], { left: 60, top: 255, transform: 'rotate(2deg)' })}
      </div>
    ),
  });
}
