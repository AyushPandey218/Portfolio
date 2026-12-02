import { NextResponse } from 'next/server';

/**
 * What you're listening to right now, via Last.fm (which Spotify scrobbles to).
 * Needs LASTFM_API_KEY and LASTFM_USER. Without them it just reports "not playing".
 */

export const dynamic = 'force-dynamic';

const { LASTFM_API_KEY: key, LASTFM_USER: user } = process.env;

let cache: { at: number; body: NowPlaying } | null = null;

export type NowPlaying =
  | { playing: false }
  | { playing: true; song: string; artist: string; album: string; albumArt: string | null; url: string };

type LastfmTrack = {
  name: string;
  url: string;
  artist: { '#text': string };
  album: { '#text': string };
  image?: { '#text': string; size: string }[];
  '@attr'?: { nowplaying?: string };
};

const reply = (body: NowPlaying) =>
  NextResponse.json(body, {
    // shared by all visitors for ~3s, so Last.fm isn't asked once per visitor but changes still show fast
    headers: { 'Cache-Control': 'public, s-maxage=3, stale-while-revalidate=5' },
  });

export async function GET() {
  if (!key || !user) return reply({ playing: false });
  if (cache && Date.now() - cache.at < 2_500) return reply(cache.body);

  try {
    const url = new URL('https://ws.audioscrobbler.com/2.0/');
    url.search = new URLSearchParams({
      method: 'user.getrecenttracks',
      user,
      api_key: key,
      format: 'json',
      limit: '1',
    }).toString();
    const res = await fetch(url, { cache: 'no-store' });

    let body: NowPlaying = { playing: false };
    if (res.ok) {
      const d = (await res.json()) as { recenttracks?: { track?: LastfmTrack[] | LastfmTrack } };
      const list = d.recenttracks?.track;
      const t = Array.isArray(list) ? list[0] : list;
      if (t && t['@attr']?.nowplaying === 'true') {
        const img = t.image?.find((i) => i.size === 'extralarge')?.['#text'] || t.image?.at(-1)?.['#text'] || '';
        body = {
          playing: true,
          song: t.name,
          artist: t.artist['#text'],
          album: t.album['#text'],
          // Last.fm's blank placeholder star isn't worth showing
          albumArt: img && !img.includes('2a96cbd8b46e442fc41c2b86b821562f') ? img : null,
          url: t.url,
        };
      }
    }
    cache = { at: Date.now(), body };
    return reply(body);
  } catch {
    return reply({ playing: false });
  }
}
