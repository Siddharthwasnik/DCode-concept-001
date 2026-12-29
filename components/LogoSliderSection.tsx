'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { TOOL_COMPANIES } from '@/data/programs';

export function LogoSliderSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const stepSize = 200;

  const scrollTrack = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || isDraggingRef.current || document.activeElement === track) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: stepSize, behavior: 'smooth' });
      }
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="tools-slider"
      className="relative border-t border-border-default py-section-sm bg-surface/90"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-text-secondary uppercase">
              Ecosystem · Stack
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
              Companies Whose Tools We Learn
            </h2>
          </div>

          {/* Slider Controls: Prev, Pause/Play, Next */}
          <div className="flex items-center gap-gutter-xs" aria-label="Logo slider controls">
            <button
              type="button"
              onClick={() => scrollTrack(-stepSize)}
              aria-label="Previous tools"
              className="inline-flex items-center justify-center w-9 h-9 bg-surface border border-border-default rounded-sm text-white hover:border-border-muted hover:text-border-muted transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume automatic scroll' : 'Pause automatic scroll'}
              aria-pressed={isPaused}
              className="inline-flex items-center justify-center w-9 h-9 bg-surface border border-border-default rounded-sm text-white hover:border-border-muted hover:text-border-muted transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(stepSize)}
              aria-label="Next tools"
              className="inline-flex items-center justify-center w-9 h-9 bg-surface border border-border-default rounded-sm text-white hover:border-border-muted hover:text-border-muted transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Focusable & Swipeable Logo Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Companies whose tools we learn. Use left and right arrow keys or swipe to scroll."
          className="flex items-stretch gap-gutter-md overflow-x-auto pb-gutter-sm cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted no-scrollbar"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollTrack(stepSize);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollTrack(-stepSize);
            }
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse') return;
            const track = trackRef.current;
            if (!track) return;
            isDraggingRef.current = true;
            startXRef.current = e.pageX - track.offsetLeft;
            startScrollLeftRef.current = track.scrollLeft;
            track.setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const track = trackRef.current;
            if (!isDraggingRef.current || !track) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            track.scrollLeft = startScrollLeftRef.current - (x - startXRef.current);
          }}
          onPointerUp={(e) => {
            if (e.pointerType !== 'mouse') return;
            isDraggingRef.current = false;
            trackRef.current?.releasePointerCapture?.(e.pointerId);
          }}
          onPointerCancel={() => {
            isDraggingRef.current = false;
          }}
          onPointerLeave={() => {
            isDraggingRef.current = false;
          }}
        >
          {TOOL_COMPANIES.map((company) => (
            <div
              key={company}
              className="shrink-0 w-44 bg-surface border border-border-muted rounded-sm py-gutter-lg px-gutter-md flex items-center justify-center text-white hover:border-white transition-colors duration-state-change select-none"
            >
              <span className="font-title text-title-lg whitespace-nowrap">{company}</span>
            </div>
          ))}
        </div>

        <p className="font-mono text-mono-md text-on-surface-variant mt-gutter-md">
          Logos do not indicate placements or partnerships.
        </p>
      </div>
    </section>
  );
}
