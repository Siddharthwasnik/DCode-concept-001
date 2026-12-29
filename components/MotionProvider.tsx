'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'framer-motion';
import { sanctumAudio } from '@/lib/ambientAudio';

interface SoundContextValue {
  isSoundOn: boolean;
  toggleSound: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  isSoundOn: false,
  toggleSound: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [isSoundOn, setIsSoundOn] = useState(false);

  const toggleSound = useCallback(() => {
    setIsSoundOn((prev) => {
      const next = !prev;
      sanctumAudio.setEnabled(next);
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      sanctumAudio.dispose();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SoundContext.Provider value={{ isSoundOn, toggleSound }}>
        {children}
      </SoundContext.Provider>
    </MotionConfig>
  );
}
