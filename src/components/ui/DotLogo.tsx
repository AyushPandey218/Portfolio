'use client';

import { useEffect, useRef } from 'react';

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

/**
 * "AP" drawn with dots. The dots scatter away from the cursor and spring
 * back into place. Static (no motion) if the visitor prefers reduced motion.
 */
export default function DotLogo({ text = 'AP', className = '' }: { text?: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let running = false;
    let visible = false;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // draw the letters off-screen and sample where the ink is
      const off = document.createElement('canvas');
      off.width = Math.round(w);
      off.height = Math.round(h);
      const o = off.getContext('2d')!;
      const font = getComputedStyle(canvas).fontFamily || 'sans-serif';
      o.fillStyle = '#fff';
      o.textAlign = 'left';
      o.textBaseline = 'middle';
      o.font = `800 ${Math.round(h * 0.92)}px ${font}`;
      o.fillText(text, 2, h / 2 + h * 0.04);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const gap = Math.max(3, Math.round(h / 34));
      dots = [];
      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          if (data[(y * off.width + x) * 4 + 3] > 140) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
        }
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dist = Math.hypot(d.x - d.hx, d.y - d.hy);
        const t = Math.min(dist / 30, 1);
        // dots that have been pushed glow green, resting ones are white
        ctx.fillStyle = `rgba(${255 - t * 96}, ${255 - t * 23}, ${255 - t * 143}, ${0.85 + t * 0.15})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.35 + t * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      let moving = false;
      const R = Math.max(40, h * 0.45);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < R && dist > 0.01) {
          const f = ((R - dist) / R) * 2.2;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.hx - d.x) * 0.06;
        d.vy += (d.hy - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) > 0.2) moving = true;
      }
      draw();
      if (moving && visible) frame = requestAnimationFrame(step);
      else running = false;
    };

    const kick = () => {
      if (reduce || running || !visible) return;
      running = true;
      frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (mouse.x > -80 && mouse.x < w + 80 && mouse.y > -80 && mouse.y < h + 80) kick();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    document.fonts?.ready.then(build);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [text]);

  return <canvas ref={canvasRef} aria-label={text} role="img" className={`block ${className}`} />;
}
