'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import { SiteHeader } from './SiteHeader';

interface StoryShellProps {
  children: ReactNode;
}

export function StoryShell({ children }: StoryShellProps) {
  const [scrollPct, setScrollPct] = useState(25);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(15, (window.scrollY / docHeight) * 100)) : 25;
      setScrollPct(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <SiteHeader variant="story" storyScrollPct={scrollPct} />
      {children}
    </>
  );
}

export function StoryVideoPlayer({ duration }: { duration: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-video bg-surface border-b border-border-default flex flex-col items-center justify-center p-gutter-md lg:p-gutter-lg overflow-hidden">
      <svg
        viewBox="0 0 320 180"
        className="pointer-events-none absolute inset-0 w-full h-full text-white opacity-20"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        aria-hidden="true"
      >
        <circle cx="160" cy="90" r="64" />
        <circle cx="160" cy="90" r="42" />
        <line x1="60" y1="90" x2="260" y2="90" />
        <line x1="160" y1="16" x2="160" y2="164" />
      </svg>
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? 'Pause student story video' : 'Play student story video'}
        aria-pressed={isPlaying}
        className="relative z-10 inline-flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-surface border border-border-muted text-white hover:border-white hover:text-border-muted transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Play className="w-6 h-6 ml-0.5" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
      <span className="relative z-10 mt-gutter-sm lg:mt-gutter-md font-mono text-label-sm text-on-surface-variant uppercase">
        {isPlaying
          ? '[ Playing Student Story Placeholder ]'
          : '[ Student Story Video Placeholder ]'}
      </span>
      <span className="absolute bottom-gutter-xs right-gutter-xs lg:bottom-gutter-sm lg:right-gutter-sm px-gutter-sm py-gutter-xs bg-surface border border-border-default rounded-xs font-mono text-mono-md text-white tabular-nums">
        {duration}
      </span>
    </div>
  );
}
