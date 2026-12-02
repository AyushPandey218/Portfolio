'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Activity as ActivityIcon, Code2, Gamepad2, Music2 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';
import { useSpotify } from '@/lib/useSpotify';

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
export interface Spotify {
  song: string;
  artist: string;
  album?: string;
  album_art_url?: string;
  track_id?: string;
  timestamps?: { start?: number; end?: number };
}
export interface Presence {
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  activities: Activity[];
  listening_to_spotify: boolean;
  spotify?: Spotify | null;
}

const STATUS = {
  online: { label: 'Online', color: '#22c55e' },
  idle: { label: 'Away', color: '#f59e0b' },
  dnd: { label: 'Do not disturb', color: '#ef4444' },
  offline: { label: 'Offline', color: '#6b7280' },
} as const;

const CODE_APPS = /visual studio code|^code$|vs ?code|cursor|zed|intellij|webstorm/i;

/** The app's own icon (VALORANT, VS Code…), resolved server-side by /api/app-icon. */
function appIconUrl(a: Activity): string | null {
  return a.application_id ? `/api/app-icon/${a.application_id}` : null;
}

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

/**
 * Live Discord presence via Lanyard's WebSocket (updates instantly, no refresh).
 * One shared connection for the whole page, however many components use it.
 */
const lanyard = {
  presence: null as Presence | null,
  listeners: new Set<(p: Presence) => void>(),
  stop: null as null | (() => void),
};

function connectLanyard(id: string) {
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
        lanyard.presence = msg.d as Presence;
        lanyard.listeners.forEach((fn) => fn(lanyard.presence!));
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
}

export function useLanyard(id: string = site.discordId) {
  const [presence, setPresence] = useState<Presence | null>(lanyard.presence);

  useEffect(() => {
    if (!id) return;
    lanyard.listeners.add(setPresence);
    if (!lanyard.stop) lanyard.stop = connectLanyard(id);
    else if (lanyard.presence) queueMicrotask(() => setPresence(lanyard.presence));
    return () => {
      lanyard.listeners.delete(setPresence);
      if (lanyard.listeners.size === 0) {
        lanyard.stop?.();
        lanyard.stop = null;
      }
    };
  }, [id]);

  return presence;
}

type View = {
  status: (typeof STATUS)[keyof typeof STATUS];
  offline: boolean;
  line: React.ReactNode | null;
  icon: string | null;
  Fallback: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
};

/** Turns the raw presence into the one thing worth showing (plus its app icon). */
function usePresenceView(): View | null {
  const presence = useLanyard(site.discordId);
  const [, tick] = useState(0);

  // refresh the "for 23 min" text
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30_000);
    return () => clearInterval(t);
  }, []);

  if (!presence) return null;

  const status = STATUS[presence.discord_status] ?? STATUS.offline;
  const game = presence.activities.find((a) => a.type === 0 && !CODE_APPS.test(a.name));
  const coding = presence.activities.find((a) => a.type === 0 && CODE_APPS.test(a.name));
  const spotify = presence.listening_to_spotify ? presence.spotify : null;

  const since = (a: Activity) =>
    elapsed(a.timestamps?.start) && <span className="text-white/40"> · {elapsed(a.timestamps?.start)}</span>;

  // Coding activity never shows file or project names (and never the file-type artwork).
  if (game) {
    return {
      status, offline: false, Fallback: Gamepad2,
      icon: appIconUrl(game) ?? assetUrl(game),
      line: <>Playing <span className="text-white font-medium">{game.name}</span>{since(game)}</>,
    };
  }
  if (coding) {
    return {
      status, offline: false, Fallback: Code2,
      icon: appIconUrl(coding),
      line: <>Coding in <span className="text-white font-medium">VS Code</span>{since(coding)}</>,
    };
  }
  if (spotify) {
    return {
      status, offline: false, Fallback: Music2,
      icon: spotify.album_art_url ?? null,
      line: (
        <>
          Listening to <span className="text-white font-medium">{spotify.song}</span>
          <span className="text-white/40"> · {spotify.artist.split(';')[0]}</span>
        </>
      ),
    };
  }
  return { status, offline: presence.discord_status === 'offline', Fallback: ActivityIcon, icon: null, line: null };
}

/** App icon with a graceful fallback if the image can't load. */
function AppIcon({ view, size, round = false }: { view: View; size: number; round?: boolean }) {
  const [failed, setFailed] = useState<string | null>(null);
  const { icon, Fallback } = view;
  const box = { width: size, height: size };
  const shape = round ? 'rounded-full' : 'rounded-[28%]';
  if (icon && failed !== icon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt=""
        width={size}
        height={size}
        style={box}
        className={`${shape} object-cover bg-white/[0.06]`}
        onError={() => setFailed(icon)}
      />
    );
  }
  return (
    <span style={box} className={`flex items-center justify-center ${shape} bg-white/[0.06] text-white/70`}>
      <Fallback className="w-1/2 h-1/2" aria-hidden={true} />
    </span>
  );
}

function StatusDot({ view, className = '' }: { view: View; className?: string }) {
  return (
    <span className={`absolute flex ${className}`}>
      {!view.offline && (
        <span className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping" style={{ background: view.status.color }} />
      )}
      <span className="relative inline-flex h-full w-full rounded-full border-2 border-[#101215]" style={{ background: view.status.color }} />
    </span>
  );
}

const idleText = (v: View) => (v.offline ? 'Probably away from the keyboard' : 'Not doing anything fun right now');

/** Card used on the About page. */
export default function DiscordStatus({ className = '' }: { className?: string }) {
  const view = usePresenceView();

  if (!view) {
    return (
      <div className={`inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs text-white/40 ${className}`}>
        <span className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
        Checking status…
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] pl-3 pr-4 py-2.5 text-left ${className}`}
      aria-live="polite"
    >
      <span className="relative shrink-0">
        <AppIcon view={view} size={36} />
        <StatusDot view={view} className="-bottom-0.5 -right-0.5 w-3 h-3" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] uppercase tracking-[0.12em] text-white/40">
          Current status · <span style={{ color: view.status.color }}>{view.status.label}</span>
        </span>
        <span className="block text-sm text-white/70 truncate max-w-[260px]">{view.line ?? idleText(view)}</span>
      </span>
    </div>
  );
}

/** Floating bottom-right widget shown on every page except About: app icon only, expands on hover / tap. */
export function StatusWidget() {
  const presenceView = usePresenceView();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [musicMode, setMusicMode] = useState(false);
  const pointer = useRef<string>('');
  const spotify = useSpotify();

  // Tapping the vinyl on a phone opens this slide-out with the song, then closes it after a few seconds.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setMusicMode(true);
      setOpen(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setOpen(false);
        setMusicMode(false);
      }, 4500);
    };
    window.addEventListener('status:show-music', show);
    return () => {
      window.removeEventListener('status:show-music', show);
      clearTimeout(timer);
    };
  }, []);

  const music = musicMode && spotify.playing ? spotify : null;
  const view: View | null =
    music && presenceView
      ? {
          ...presenceView,
          offline: false,
          icon: music.albumArt,
          Fallback: Music2,
          line: (
            <>
              <span className="text-white font-medium">{music.song}</span>
              <span className="text-white/40"> · {music.artist}</span>
            </>
          ),
        }
      : presenceView;

  // The About page already has the full status card.
  if (!view || pathname === '/about') return null;

  return (
    <button
      type="button"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOpen(true)}
      onBlur={() => {
        setOpen(false);
        setMusicMode(false);
      }}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      // mouse users get hover; touch users tap to toggle
      onClick={() => {
        if (pointer.current === 'mouse') return;
        setMusicMode(false);
        setOpen((o) => !o);
      }}
      aria-expanded={open}
      aria-label={`Current status: ${view.status.label}`}
      className="status-widget group fixed bottom-5 right-5 z-40 rounded-full text-left cursor-pointer"
    >
      <LiquidGlass
        as="span"
        bezel={12}
        strength={36}
        className="flex items-center rounded-full border border-white/[0.1] bg-[#101215]/55 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors group-hover:border-white/20"
      >
      <span className="relative shrink-0">
        <AppIcon view={view} size={40} round />
        <StatusDot view={view} className="bottom-0 right-0 w-3 h-3" />
      </span>
      <span
        className={`grid transition-[grid-template-columns,opacity] duration-300 ease-out ${
          open ? 'grid-cols-[1fr] opacity-100' : 'grid-cols-[0fr] opacity-0'
        }`}
      >
        <span className="overflow-hidden" aria-live="polite">
          <span className="block whitespace-nowrap pl-3 pr-3">
            <span className="block text-[10px] uppercase tracking-[0.14em] text-white/40">
              {music ? (
                <span className="text-[#1ed760]">Listening on Spotify</span>
              ) : (
                <>
                  Current status · <span style={{ color: view.status.color }}>{view.status.label}</span>
                </>
              )}
            </span>
            <span className="block text-[13px] text-white/70 truncate max-w-[170px] sm:max-w-[240px]">{view.line ?? idleText(view)}</span>
          </span>
        </span>
      </span>
      </LiquidGlass>
    </button>
  );
}
