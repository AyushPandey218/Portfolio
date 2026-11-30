'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { INTRO_STORAGE_KEY } from '@/components/intro/IntroOverlay';

const IntroOverlay = dynamic(
  () => import('@/components/intro/IntroOverlay'),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 z-50 bg-black" />,
  },
);

interface IntroContextValue {
  replayIntro: () => void;
  showIntro: boolean;
}

const IntroContext = createContext<IntroContextValue>({
  replayIntro: () => {},
  showIntro: true,
});

export function useReplayIntro() {
  return useContext(IntroContext);
}

export default function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // The contact card is opened from a QR code, so it never shows the intro.
  const skipIntro = pathname === '/card';
  const [showIntro, setShowIntro] = useState(!skipIntro);
  const [replayKey, setReplayKey] = useState(0);

  const handleComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    sessionStorage.removeItem(INTRO_STORAGE_KEY);
    setShowIntro(true);
    setReplayKey((k) => k + 1);
  }, []);

  return (
    <IntroContext.Provider value={{ replayIntro, showIntro }}>
      {showIntro && !skipIntro && (
        <IntroOverlay key={replayKey} onComplete={handleComplete} />
      )}
      {children}
    </IntroContext.Provider>
  );
}
