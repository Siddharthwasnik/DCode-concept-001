'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandWordmark } from './BrandMark';

const SESSION_KEY = 'dcg_intro_seen';
const LOADER_DURATION_MS = 1150;

/**
 * Brief, skippable intro curtain for first-time desktop/standard sessions.
 * Immediately bypassed under prefers-reduced-motion or repeat visits within the same session.
 */
export function SanctumLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in private iframes
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, LOADER_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] bg-surface flex flex-col items-center justify-center gap-gutter-lg px-gutter-md"
          role="status"
          aria-live="polite"
          aria-label="Loading D'Code Gurukul"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="text-white"
          >
            <BrandWordmark className="h-6 sm:h-7 w-auto fill-current" />
          </motion.div>

          <div className="w-48 h-px bg-white/25 overflow-hidden" aria-hidden="true">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: LOADER_DURATION_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-border-muted origin-left"
            />
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-gutter-sm px-gutter-md py-gutter-xs border border-border-default rounded-sm font-mono text-label-sm text-white uppercase hover:border-border-muted hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
