'use client';

import { useEffect } from 'react';
import { site } from '@/lib/site';

const ART = String.raw`
    _    ____
   / \  |  _ \
  / _ \ | |_) |
 / ___ \|  __/
/_/   \_\_|
`;

/** A little hello for anyone who opens DevTools. Runs once per visit. */
export default function ConsoleGreeting() {
  useEffect(() => {
    const w = window as unknown as { __apHello?: boolean };
    if (w.__apHello) return;
    w.__apHello = true;

    console.log(`%c${ART}`, 'color:#22d3ee;font-family:monospace;font-weight:bold;line-height:1.1');
    console.log(
      '%cHey, you opened the console 👀%c\nLike poking around under the hood? So do I.',
      'font-size:16px;font-weight:bold;color:#ffffff',
      'font-size:13px;color:#a1a1aa',
    );
    if (site.availability.open) {
      console.log(
        `%c● ${site.availability.text}%c\n✉  ${site.email}\n⌘  ${site.github}`,
        'font-size:13px;font-weight:bold;color:#9FE870',
        'font-size:13px;color:#d4d4d8;line-height:1.6',
      );
    }
  }, []);

  return null;
}
