'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-white/30 focus:bg-white/[0.05]';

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
    <form onSubmit={onSubmit} className="w-full max-w-xl mx-auto text-left mb-14">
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
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold disabled:opacity-60 disabled:cursor-wait"
          whileHover={status === 'sending' ? undefined : { scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
          {status !== 'sending' && (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          )}
        </motion.button>

        <div aria-live="polite" className="text-sm">
          <AnimatePresence mode="wait">
            {status === 'sent' && (
              <motion.p key="sent" className="text-[#9FE870]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                ✓ Message sent. I&apos;ll get back to you soon.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p key="error" className="text-red-400" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                Something went wrong. Please email me at{' '}
                <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
