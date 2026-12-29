'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { YOUTUBE_COURSES } from '@/data/videos';
import type { TrackKey } from '@/data/types';

const FILTER_OPTIONS: { key: 'all' | TrackKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web' },
  { key: 'data-science', label: 'Data Science' },
  { key: 'ai-ml', label: 'AI/ML' },
];

export function FreeCoursesSection() {
  const [activeTrack, setActiveTrack] = useState<'all' | TrackKey>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleCourses =
    activeTrack === 'all'
      ? YOUTUBE_COURSES
      : YOUTUBE_COURSES.filter((course) => course.trackKey === activeTrack);

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % FILTER_OPTIONS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = FILTER_OPTIONS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const nextOption = FILTER_OPTIONS[nextIndex];
    setActiveTrack(nextOption.key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="free-courses"
      className="relative border-t border-border-default py-section-sm bg-surface/88"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-text-secondary uppercase">
              Open Archive · YouTube
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
              Free YouTube Courses
            </h2>
          </div>

          {/* Accessible Track Filter Tablist */}
          <div
            role="tablist"
            aria-label="Filter courses by track"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {FILTER_OPTIONS.map((option, index) => {
              const isSelected = activeTrack === option.key;
              return (
                <button
                  key={option.key}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`course-tab-${option.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="free-courses-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => setActiveTrack(option.key)}
                  className={`relative px-gutter-md py-gutter-xs rounded-sm border font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted ${
                    isSelected
                      ? 'border-white text-text-inverse'
                      : 'border-border-default bg-surface text-on-surface-variant hover:border-border-muted hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="course-track-active-bg"
                      className="absolute inset-0 bg-white rounded-xs"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="free-courses-panel"
          role="tabpanel"
          aria-labelledby={`course-tab-${activeTrack}`}
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {visibleCourses.map((course) => (
              <motion.article
                key={course.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-surface border border-border-muted rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-white"
              >
                <div>
                  <div className="relative aspect-video bg-surface border-b border-border-default flex flex-col items-center justify-center gap-gutter-xs text-on-surface-variant">
                    <PlayCircle className="w-9 h-9 text-white" strokeWidth={1.35} aria-hidden="true" />
                    <span className="font-mono text-label-sm uppercase">
                      [Thumbnail Placeholder]
                    </span>
                    <span className="font-mono text-label-sm text-white bg-surface px-gutter-sm py-gutter-xs rounded-xs border border-border-default absolute bottom-2 right-2 tabular-nums">
                      {course.duration}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      {course.trackLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-white">
                      {course.title}
                    </h3>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-white/25 flex items-center justify-between">
                  <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                    Duration: {course.duration}
                  </span>
                  <a
                    href={course.href}
                    aria-disabled={course.href.startsWith('#youtube-course-') || undefined}
                    title={
                      course.href.startsWith('#youtube-course-')
                        ? '[YouTube course link placeholder]'
                        : undefined
                    }
                    onClick={(e) => {
                      if (course.href.startsWith('#youtube-course-')) {
                        e.preventDefault();
                      }
                    }}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-white hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>Watch free</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </footer>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
