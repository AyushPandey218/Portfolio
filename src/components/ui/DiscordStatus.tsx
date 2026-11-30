'use client';

import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import { site } from '@/lib/site';

/* Minimal shapes of the Lanyard presence payload we use */
interface Activity {
  type: number; // 0 playing, 2 listening, 4 custom status
  name: string;
  details?: string;
  state?: string;
  application_id?: string;
  timestamps?: { start?: number };
  assets?: { large_image?: string };
}
interface Presence {
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  activities: Activity[];
  listening_to_spotify: boolean;
  spotify?: { song: string; artist: string; album_art_url?: string } | null;
}

const STATUS = {
  online: { label: 'Online', color: '#22c55e' },
  idle: { label: 'Away', color: '#f59e0b' },
  dnd: { label: 'Do not disturb', color: '#ef4444' },
  offline: { label: 'Offline', color: '#6b7280' },
} as const;

const CODE_APPS = /visual studio code|^code$|vs ?code|cursor|zed|intellij|webstorm/i;

function assetUrl(a: Activity): string | null {
  const img = a.assets?.large_image;
  if (!img) return null;
  if (img.startsWith('mp:')) return `https://media.discordapp.net/${img.slice(3)}`;
  if (a.application_id) return `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png`;
  return null;
}

function elapsed(start?: number) {
  if (!start) return null;
  const mins = Math.max(0, Math.floor((Date.now() - start) / 60000));
  if (mins < 1) return 'just started';
  if (mins < 60) return `for ${mins} min`;
  const h = Math.floor(mins / 60);
  return `for ${h} hr${h > 1 ? 's' : ''}${mins % 60 ? ` ${mins % 60} min` : ''}`;
}

/** Live Discord presence via Lanyard's WebSocket (updates instantly, no refresh). */
function useLanyard(id: string) {
  const [presence, setPresence] = useState<Presence | null>(null);

  useEffect(() => {
    if (!id) return;
    let ws: WebSocket | null = null;
    let heartbeat: ReturnType<typeof setInterval> | null = null;
    let retry: ReturnType<typeof setTimeout> | null = null;
    let closed = false;

    const connect = () => {
      ws = new WebSocket('wss://api.lanyard.rest/socket');
      ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.op === 1) {
          heartbeat = setInterval(() => ws?.readyState === 1 && ws.send(JSON.stringify({ op: 3 })), msg.d.heartbeat_interval);
          ws?.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }));
        } else if (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE') {
          setPresence(msg.d as Presence);
        }
      };
      ws.onclose = () => {
        if (heartbeat) clearInterval(heartbeat);
        if (!closed) retry = setTimeout(connect, 5000);
      };
    };
    connect();

    return () => {
      closed = true;
      if (heartbeat) clearInterval(heartbeat);
      if (retry) clearTimeout(retry);
      ws?.close();
    };
  }, [id]);

  return presence;
}

export default function DiscordStatus({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const presence = useLanyard(site.discordId);
  const [, tick] = useState(0);

  // refresh the "for 23 min" text
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30_000);
    return () => clearInterval(t);
  }, []);

  if (!presence) {
    return (
      <div className={`inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs text-white/40 ${className}`}>
        <span className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
        Checking status…
      </div>
    );
  }

  const status = STATUS[presence.discord_status] ?? STATUS.offline;
  const game = presence.activities.find((a) => a.type === 0 && !CODE_APPS.test(a.name));
  const coding = presence.activities.find((a) => a.type === 0 && CODE_APPS.test(a.name));
  const spotify = presence.listening_to_spotify ? presence.spotify : null;

  // Pick the single most interesting thing to show. Coding activity never shows file or project names.
  let line: React.ReactNode = null;
  let icon: string | null = null;
  if (game) {
    line = (
      <>
        Playing <span className="text-white font-medium">{game.name}</span>
        {elapsed(game.timestamps?.start) && <span className="text-white/40"> · {elapsed(game.timestamps?.start)}</span>}
      </>
    );
    icon = assetUrl(game);
  } else if (coding) {
    line = (
      <>
        Coding in <span className="text-white font-medium">VS Code</span>
        {elapsed(coding.timestamps?.start) && <span className="text-white/40"> · {elapsed(coding.timestamps?.start)}</span>}
      </>
    );
  } else if (spotify) {
    line = (
      <>
        Listening to <span className="text-white font-medium">{spotify.song}</span>
        <span className="text-white/40"> · {spotify.artist.split(';')[0]}</span>
      </>
    );
    icon = spotify.album_art_url ?? null;
  }

  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] pl-2.5 pr-3.5 py-1.5 text-xs text-white/60 max-w-full ${className}`}
        aria-live="polite"
        title={`Current status: ${status.label}`}
      >
        <span className="relative flex w-2 h-2 shrink-0">
          {presence.discord_status !== 'offline' && (
            <span className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping" style={{ background: status.color }} />
          )}
          <span className="relative inline-flex w-2 h-2 rounded-full" style={{ background: status.color }} />
        </span>
        {icon && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" width={16} height={16} className="w-4 h-4 rounded object-cover" />
        )}
        <span className="truncate">{line ?? status.label}</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] pl-3 pr-4 py-2.5 text-left ${className}`}
      aria-live="polite"
    >
      <span className="relative shrink-0">
        {icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" width={32} height={32} className="w-8 h-8 rounded-lg object-cover" />
        ) : (
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.06] text-white/70">
            <Activity className="w-4 h-4" aria-hidden="true" />
          </span>
        )}
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#101215]"
          style={{ background: status.color }}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] uppercase tracking-[0.12em] text-white/40">
          Current status · <span style={{ color: status.color }}>{status.label}</span>
        </span>
        <span className="block text-sm text-white/70 truncate max-w-[260px]">
          {line ?? (presence.discord_status === 'offline' ? 'Probably away from the keyboard' : 'Not playing anything right now')}
        </span>
      </span>
    </div>
  );
}
