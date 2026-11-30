import { NextResponse } from 'next/server';

/**
 * Redirects to the icon of a Discord application (the app/game you're using),
 * e.g. /api/app-icon/700136079562375258 -> VALORANT's icon on Discord's CDN.
 * Looked up server-side so the browser never has to call Discord's API (CORS).
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{15,22}$/.test(id)) return new NextResponse(null, { status: 400 });

  try {
    const res = await fetch(`https://discord.com/api/v10/applications/${id}/rpc`, {
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) return new NextResponse(null, { status: 404 });
    const app = (await res.json()) as { icon?: string | null };
    if (!app.icon) return new NextResponse(null, { status: 404 });

    return NextResponse.redirect(`https://cdn.discordapp.com/app-icons/${id}/${app.icon}.png?size=128`, {
      status: 302,
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=86400' },
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
}
