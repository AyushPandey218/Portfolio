import { NextResponse } from 'next/server';

/**
 * What you're playing on Spotify right now, straight from Spotify (no Discord).
 * Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN
 * (see scripts/spotify-token.mjs). Without them it just reports "not playing".
 */

export const dynamic = 'force-dynamic';

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;

let token: { value: string; expires: number } | null = null;
let cache: { at: number; body: NowPlaying } | null = null;
let backoffUntil = 0; // set when Spotify says "slow down" (429)

export type NowPlaying =
  | { playing: false }
  | {
      playing: true;
      song: string;
      artist: string;
      album: string;
      albumArt: string | null;
      url: string;
      progressMs: number;
      durationMs: number;
      fetchedAt: number;
    };

async function accessToken() {
  if (token && token.expires > Date.now() + 30_000) return token.value;
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh! }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  const d = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: d.access_token, expires: Date.now() + d.expires_in * 1000 };
  return token.value;
}

const reply = (body: NowPlaying) =>
  NextResponse.json(body, {
    // shared by all visitors for ~1s, so Spotify isn't asked once per visitor but changes show almost live
    headers: { 'Cache-Control': 'public, s-maxage=1, stale-while-revalidate=2' },
  });

export async function GET() {
  if (!id || !secret || !refresh) return reply({ playing: false });
  if (cache && Date.now() - cache.at < 1_200) return reply(cache.body);
  if (Date.now() < backoffUntil) return reply(cache?.body ?? { playing: false });

  try {
    const res = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
      headers: { Authorization: `Bearer ${await accessToken()}` },
      cache: 'no-store',
    });

    if (res.status === 429) {
      backoffUntil = Date.now() + (Number(res.headers.get('retry-after')) || 5) * 1000;
      return reply(cache?.body ?? { playing: false });
    }

    let body: NowPlaying = { playing: false };
    if (res.status === 200) {
      const d = await res.json();
      const item = d.item;
      if (d.is_playing && item && d.currently_playing_type === 'track') {
        body = {
          playing: true,
          song: item.name,
          artist: (item.artists ?? []).map((a: { name: string }) => a.name).join(', '),
          album: item.album?.name ?? '',
          albumArt: item.album?.images?.[1]?.url ?? item.album?.images?.[0]?.url ?? null,
          url: item.external_urls?.spotify ?? 'https://open.spotify.com',
          progressMs: d.progress_ms ?? 0,
          durationMs: item.duration_ms ?? 0,
          fetchedAt: Date.now(),
        };
      }
    }
    cache = { at: Date.now(), body };
    return reply(body);
  } catch {
    return reply({ playing: false });
  }
}
