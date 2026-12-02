// Shown while a page is loading (e.g. on a slow connection): glassy shimmering placeholders.
export default function Loading() {
  return (
    <main className="min-h-screen w-full max-w-5xl mx-auto px-8 md:px-16 lg:px-24 pt-36 pb-20" aria-busy="true" aria-label="Loading">
      <div className="shimmer h-3 w-28 rounded-full mb-6" />
      <div className="shimmer h-10 md:h-14 w-3/4 rounded-2xl mb-4" />
      <div className="shimmer h-10 md:h-14 w-1/2 rounded-2xl mb-12" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="shimmer h-40 rounded-2xl border border-white/[0.06]" />
        <div className="shimmer h-40 rounded-2xl border border-white/[0.06]" />
      </div>
      <div className="shimmer h-56 rounded-2xl border border-white/[0.06] mt-4" />
    </main>
  );
}
