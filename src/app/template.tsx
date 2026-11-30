// Re-mounts on every navigation, so the fade-in plays each time you change page.
// Uses a CSS animation (not JS), so content is never hidden if scripts are slow.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
