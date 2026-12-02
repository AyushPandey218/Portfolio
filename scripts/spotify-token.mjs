// One-time helper: gets the Spotify refresh token for the "now playing" vinyl.
//
// 1. Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local
// 2. In your Spotify app settings, add this Redirect URI: http://127.0.0.1:8888/callback
// 3. Run:  node scripts/spotify-token.mjs   and approve in the browser
// 4. It saves SPOTIFY_REFRESH_TOKEN into .env.local for you
//
// Your keys never leave your computer except to talk to Spotify.

import http from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { exec } from 'node:child_process';

const ENV = '.env.local';
const env = existsSync(ENV)
  ? Object.fromEntries(
      readFileSync(ENV, 'utf8')
        .split(/\r?\n/)
        .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
        .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
    )
  : {};

const id = env.SPOTIFY_CLIENT_ID;
const secret = env.SPOTIFY_CLIENT_SECRET;
if (!id || !secret) {
  console.error('\nAdd SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local first.\n');
  process.exit(1);
}

const REDIRECT = 'http://127.0.0.1:8888/callback';
const auth = new URL('https://accounts.spotify.com/authorize');
auth.search = new URLSearchParams({
  client_id: id,
  response_type: 'code',
  redirect_uri: REDIRECT,
  scope: 'user-read-currently-playing',
}).toString();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT);
  if (url.pathname !== '/callback') return res.end();
  const code = url.searchParams.get('code');
  if (!code) {
    res.end('Spotify did not send a code: ' + (url.searchParams.get('error') ?? 'unknown error'));
    return server.close();
  }

  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: REDIRECT }),
  });
  const data = await r.json();
  if (!data.refresh_token) {
    res.end('Could not get a refresh token: ' + JSON.stringify(data));
    console.error('Failed:', data);
    return server.close();
  }

  let text = existsSync(ENV) ? readFileSync(ENV, 'utf8') : '';
  text = /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(text)
    ? text.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, `SPOTIFY_REFRESH_TOKEN=${data.refresh_token}`)
    : text.replace(/\s*$/, '\n') + `SPOTIFY_REFRESH_TOKEN=${data.refresh_token}\n`;
  writeFileSync(ENV, text);

  res.setHeader('Content-Type', 'text/html');
  res.end('<body style="font-family:sans-serif;background:#0a0a0a;color:#fff;padding:40px"><h2>Done ✓</h2><p>Saved to .env.local. You can close this tab.</p></body>');
  console.log('\n✓ Saved SPOTIFY_REFRESH_TOKEN to .env.local\n');
  server.close();
});

server.listen(8888, '127.0.0.1', () => {
  console.log('\nOpening Spotify to approve access…\nIf it does not open, visit:\n' + auth + '\n');
  const open = process.platform === 'win32' ? `start "" "${auth}"` : process.platform === 'darwin' ? `open "${auth}"` : `xdg-open "${auth}"`;
  exec(open);
});
