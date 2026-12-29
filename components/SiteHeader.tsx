'use client';

import Link from 'next/link';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { BrandWordmark } from './BrandMark';
import { useSound } from './MotionProvider';
import { CHAPTERS } from '@/data/site';
import { trackJoinClick } from '@/lib/analytics';

interface SiteHeaderProps {
  variant?: 'landing' | 'story';
  activeChapterId?: string;
  storyScrollPct?: number;
}

export function SiteHeader({
  variant = 'landing',
  activeChapterId = 'torana',
  storyScrollPct = 25,
}: SiteHeaderProps) {
  const { isSoundOn, toggleSound } = useSound();
  const prefix = variant === 'story' ? '/' : '';

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((chapter) => chapter.id === activeChapterId)
  );
  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const progressPct = ((activeIndex + 1) / CHAPTERS.length) * 100;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-surface/92 border-b border-border-default">
      <div className="max-w-7xl mx-auto px-3 sm:px-gutter-md lg:px-page-margin h-14 lg:h-16 flex items-center justify-between gap-2 sm:gap-gutter-sm lg:gap-gutter-lg">
        {/* White Brand Wordmark with Spiral O */}
        <Link
          href={variant === 'story' ? '/' : '#torana'}
          className="inline-flex items-center gap-gutter-xs text-white transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted whitespace-nowrap shrink-0"
          aria-label="D'Code Gurukul Home"
        >
          <BrandWordmark className="h-3.5 sm:h-4 w-auto fill-current" />
        </Link>

        {/* Center Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <Link
            href={`${prefix}#parampara`}
            className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            About
          </Link>
          <Link
            href={`${prefix}#adhikari`}
            className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Programs
          </Link>
          <Link
            href={`${prefix}#viveka`}
            className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Mentors
          </Link>
          <Link
            href={`${prefix}#process`}
            className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Process
          </Link>
        </nav>

        {/* Right Controls: Sound Toggle (off by default) + Join Gurukul CTA */}
        <div className="flex items-center gap-1.5 sm:gap-gutter-xs lg:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isSoundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
            aria-pressed={isSoundOn}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 bg-surface text-white border border-border-default rounded-sm transition-colors duration-state-change ease-state-change hover:border-border-muted hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer shrink-0"
          >
            {isSoundOn ? (
              <Volume2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <Link
            href={`${prefix}#prashna`}
            onClick={() => trackJoinClick('header')}
            className="inline-flex items-center gap-1.5 sm:gap-gutter-sm lg:gap-gutter-md bg-white text-text-inverse pl-2.5 sm:pl-gutter-sm lg:pl-gutter-md pr-1 py-1 sm:py-gutter-xs rounded-sm border border-white font-label text-[13px] sm:text-label-lg leading-none transition-colors duration-state-change ease-state-change hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted whitespace-nowrap shrink-0"
          >
            <span>Join Gurukul</span>
            <span
              className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 bg-surface text-white rounded-xs"
              aria-hidden="true"
            >
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.75} />
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Chapter Progress Bar */}
      {variant === 'landing' ? (
        <div className="lg:hidden px-gutter-md py-gutter-xs bg-surface border-t border-white/25 flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-label-sm text-white uppercase whitespace-nowrap shrink-0">
            {activeChapter.label}
          </span>
          <div className="flex-1 h-px bg-white/30 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-border-muted origin-left transition-transform duration-chapter-shift"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0">
            05
          </span>
        </div>
      ) : (
        <div className="lg:hidden w-full h-px bg-white/30" aria-hidden="true">
          <div
            className="h-full bg-border-muted origin-left transition-transform duration-chapter-shift"
            style={{ transform: `scaleX(${Math.min(100, Math.max(15, storyScrollPct)) / 100})` }}
          />
        </div>
      )}
    </header>
  );
}
