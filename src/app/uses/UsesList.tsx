'use client';

import { motion } from 'framer-motion';
import {
  Bot, Box, CircuitBoard, Code2, Cpu, Gpu, Globe, Headphones, Keyboard, MemoryStick, MessageCircle, Monitor, Mouse, PenTool, Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { usesGroups, type UsesIcon } from '@/lib/uses';

const easing = [0.16, 1, 0.3, 1] as const;

const icons: Record<UsesIcon, LucideIcon> = {
  cpu: Cpu,
  board: CircuitBoard,
  gpu: Gpu,
  ram: MemoryStick,
  monitor: Monitor,
  keyboard: Keyboard,
  mouse: Mouse,
  headphones: Headphones,
  phone: Smartphone,
  code: Code2,
  ai: Bot,
  browser: Globe,
  design: PenTool,
  box: Box,
  chat: MessageCircle,
};

export default function UsesList() {
  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pb-20 space-y-14 md:space-y-20">
      {usesGroups.map((group) => (
        <motion.div
          key={group.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: easing }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-5">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{group.title}</h2>
            <p className="text-sm text-white/45">{group.description}</p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {group.items.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <motion.li
                  key={item.name}
                  className="spot group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 hover:border-white/[0.18] hover:bg-white/[0.045] transition-colors duration-300"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: easing, delay: i * 0.04 }}
                >
                  <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/70 group-hover:text-white group-hover:border-white/20 transition-colors duration-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-white leading-snug">{item.name}</span>
                    <span className="block text-xs text-white/50 mt-0.5 leading-relaxed">{item.note}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      ))}

      <p className="text-center text-sm text-white/40">
        🎮 Gaming? Same rig. Valorant runs on this exact setup.
      </p>
    </section>
  );
}
