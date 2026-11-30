'use client';

import { useEffect, useRef } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 53 columns (weeks) x 7 rows (Sun..Sat), ending today. */
function buildWeeks(calendar: Record<string, number>) {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 52 * 7 - today.getUTCDay());

  const weeks: { date: string; count: number; future: boolean }[][] = [];
  const monthLabels: { col: number; label: string }[] = [];
  const d = new Date(start);
  let lastMonth = -1;
  for (let w = 0; w < 53; w++) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const key = d.toISOString().slice(0, 10);
      if (i === 0 && d.getUTCMonth() !== lastMonth) {
        lastMonth = d.getUTCMonth();
        if (w > 0 || d.getUTCDate() <= 7) monthLabels.push({ col: w, label: MONTHS[lastMonth] });
      }
      week.push({ date: key, count: calendar[key] ?? 0, future: d > today });
      d.setUTCDate(d.getUTCDate() + 1);
    }
    weeks.push(week);
  }
  return { weeks, monthLabels };
}

/** Year heatmap. `rgb` is the accent colour as "r,g,b". Scrolls to the latest weeks on small screens. */
export default function Heatmap({
  calendar,
  rgb,
  summary,
  unit,
}: {
  calendar: Record<string, number>;
  rgb: string;
  summary: React.ReactNode;
  unit: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const cellColor = (count: number) => {
    if (count === 0) return 'rgba(255,255,255,0.05)';
    if (count < 2) return `rgba(${rgb},0.3)`;
    if (count < 4) return `rgba(${rgb},0.5)`;
    if (count < 7) return `rgba(${rgb},0.72)`;
    return `rgba(${rgb},0.95)`;
  };
  const { weeks, monthLabels } = buildWeeks(calendar);

  return (
    <div className="min-w-0">
      <p className="text-[11px] text-white/55 mb-2">{summary}</p>
      <div ref={scrollRef} className="overflow-x-auto -mx-2 px-2 pb-1">
        <div className="min-w-[440px]">
          <div className="relative h-4 mb-1 text-[10px] text-white/35">
            {monthLabels.map((m) => (
              <span key={`${m.col}-${m.label}`} className="absolute" style={{ left: `${(m.col / 53) * 100}%` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-[2px]" style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}>
            {weeks.flat().map((day) => (
              <div
                key={day.date}
                title={day.future ? undefined : `${day.count} ${unit}${day.count === 1 ? '' : 's'} on ${day.date}`}
                className="aspect-square rounded-[2px]"
                style={{ background: day.future ? 'transparent' : cellColor(day.count) }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 mt-2 text-[10px] text-white/35 justify-end">
        Less
        {[0, 1, 3, 5, 8].map((n) => (
          <span key={n} className="w-2 h-2 rounded-[2px]" style={{ background: cellColor(n) }} />
        ))}
        More
      </div>
    </div>
  );
}
