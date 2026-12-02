import { NextResponse } from 'next/server';

/**
 * What you're listening to right now, via ListenBrainz (free, no API key needed).
 * Set LISTENBRAINZ_USER to your ListenBrainz username. Without it this just reports "not playing".
 */

export const dynamic = 'force-dynamic';

const user = process.env.LISTENBRAINZ_USER;
const API = 'https://api.listenbrainz.org/1';
const UA = { 'User-Agent': 'ayushpandey.is-a.dev now-playing (portfolio)' };

let cache: { at: number; body: NowPlaying } | null = null;
const artCache = new Map<string, string | null>();

export type NowPlaying =
  | { playing: false }
  | { playing: true; song: string; artist: string; album: string; albumArt: string | null; url: string };

type Meta = {
  artist_name: string;
  track_name: string;
  release_name?: string;
  additional_info?: { origin_url?: string; spotify_id?: string };
  mbid_mapping?: { caa_id?: number; caa_release_mbid?: string };
};

const coverUrl = (mbid?: string, caa?: number) =>
  mbid && caa ? `https://coverartarchive.org/release/${mbid}/${caa}-250.jpg` : null;

/** Album art from the Cover Art Archive, looked up by artist + song name (cached per song). */
async function findArt(m: Meta) {
  const direct = coverUrl(m.mbid_mapping?.caa_release_mbid, m.mbid_mapping?.caa_id);
  if (direct) return direct;
  const key = `${m.artist_name}|${m.track_name}`;
  if (artCache.has(key)) return artCache.get(key)!;
  let art: string | null = null;
  try {
    const q = new URLSearchParams({ artist_name: m.artist_name, recording_name: m.track_name });
    if (m.release_name) q.set('release_name', m.release_name);
    const r = await fetch(`${API}/metadata/lookup/?${q}`, { headers: UA, next: { revalidate: 86400 } });
    if (r.ok) {
      const d = (await r.json()) as { caa_release_mbid?: string; caa_id?: number };
      art = coverUrl(d.caa_release_mbid, d.caa_id);
    }
  } catch {
    /* no art is fine */
  }
  artCache.set(key, art);
  return art;
}

const reply = (body: NowPlaying) =>
  NextResponse.json(body, {
    // shared by all visitors for ~3s, so ListenBrainz isn't asked once per visitor but changes still show fast
    headers: { 'Cache-Control': 'public, s-maxage=3, stale-while-revalidate=5' },
  });

export async function GET() {
  if (!user) return reply({ playing: false });
  if (cache && Date.now() - cache.at < 2_500) return reply(cache.body);

  try {
    const res = await fetch(`${API}/user/${encodeURIComponent(user)}/playing-now`, { headers: UA, cache: 'no-store' });
    let body: NowPlaying = { playing: false };
    if (res.ok) {
      const d = (await res.json()) as { payload?: { listens?: { track_metadata: Meta }[] } };
      const m = d.payload?.listens?.[0]?.track_metadata;
      if (m?.track_name) {
        const spotify = m.additional_info?.spotify_id || m.additional_info?.origin_url;
        body = {
          playing: true,
          song: m.track_name,
          artist: m.artist_name,
          album: m.release_name ?? '',
          albumArt: await findArt(m),
          url:
            spotify && spotify.startsWith('http')
              ? spotify
              : `https://open.spotify.com/search/${encodeURIComponent(`${m.track_name} ${m.artist_name}`)}`,
        };
      }
    }
    cache = { at: Date.now(), body };
    return reply(body);
  } catch {
    return reply({ playing: false });
  }
}
