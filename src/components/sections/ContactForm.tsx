'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/lib/site';
import LiquidGlass from '@/components/ui/LiquidGlass';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-1px_0_rgba(0,0,0,0.25)] transition-[border-color,background-color,box-shadow] duration-300 focus:border-[#9FE870]/45 focus:bg-white/[0.06] focus:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_4px_rgba(159,232,112,0.08)]';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  if (!site.web3formsKey) return null;

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', site.web3formsKey);
    formData.append('subject', `New message from your portfolio: ${formData.get('name') ?? ''}`);
    formData.append('from_name', 'Portfolio contact form');

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await response.json();
      if (data.success) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <LiquidGlass bezel={22} strength={46} className="w-full max-w-xl mx-auto mb-14 rounded-[28px] border border-white/[0.1] bg-white/[0.025] p-5 sm:p-6 shadow-2xl shadow-black/50">
    <form onSubmit={onSubmit} className="relative text-left">
      {/* Honeypot: hidden from people, bots fill it in and get rejected */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      <div className="grid sm:grid-cols-2 gap-3 mb-3">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input type="text" name="name" required placeholder="Your name" autoComplete="name" className={inputClass} />
        </label>
        <label className="block">
          <span className="sr-only">Your email</span>
          <input type="email" name="email" required placeholder="Your email" autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="block mb-4">
        <span className="sr-only">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What would you like to build?"
          className={`${inputClass} resize-none`}
        />
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          className="liquid-glass relative inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold disabled:opacity-60 disabled:cursor-wait"
          whileHover={status === 'sending' ? undefined : { scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <span aria-hidden="true" className="liquid-glass__shine" />
          <span className="relative">{status === 'sending' ? 'Sending…' : 'Send message'}</span>
          {status !== 'sending' && (
            <svg className="relative w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          )}
        </motion.button>

        <div aria-live="polite" className="text-sm">
          <AnimatePresence mode="wait">
            {status === 'error' && (
              <motion.p key="error" className="text-red-400" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                Something went wrong. Please email me at{' '}
                <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Glass "sent" popup over the form */}
      <AnimatePresence>
        {status === 'sent' && (
          <motion.div
            className="absolute -inset-2 z-10 flex items-center justify-center rounded-3xl bg-[#0a0a0a]/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="status"
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            >
              <LiquidGlass
                bezel={20}
                strength={44}
                className="flex flex-col items-center text-center rounded-3xl border border-white/[0.14] bg-[#0b0d10]/70 px-8 py-7 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              >
                <motion.span
                  className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#9FE870] text-[#163300] shadow-[0_0_30px_rgba(159,232,112,0.45)]"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
                >
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.25 }} />
                  </svg>
                </motion.span>
                <p className="relative mt-4 text-lg font-semibold text-white">Message sent!</p>
                <p className="relative mt-1 text-sm text-white/60">Thanks, I&apos;ll get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="relative mt-5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 text-xs font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors"
                >
                  Send another
                </button>
              </LiquidGlass>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
    </LiquidGlass>
  );
}
