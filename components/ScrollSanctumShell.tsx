'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { SanctumBackdrop } from './three/SanctumBackdrop';
import { SanctumLoader } from './SanctumLoader';
import { INITIAL_CAMERA_RIG, type CameraRigState } from '@/lib/cameraRig';
import { SiteHeader } from './SiteHeader';
import { CHAPTERS } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

interface ScrollSanctumShellProps {
  children: ReactNode;
}

/**
 * Coordinates GSAP ScrollTrigger camera choreography for the 3D sanctum
 * while leaving all UI transitions exclusively to Framer Motion.
 */
export function ScrollSanctumShell({ children }: ScrollSanctumShellProps) {
  const cameraRigRef = useRef<CameraRigState>({ ...INITIAL_CAMERA_RIG });
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>('torana');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let ctx: gsap.Context | null = null;

    const setupTriggers = (prefersReduced: boolean) => {
      ctx?.revert();
      ctx = gsap.context(() => {
        CHAPTERS.forEach((chapter) => {
          const el = document.getElementById(chapter.id);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 52%',
            end: 'bottom 52%',
            onEnter: () => setActiveChapterId(chapter.id),
            onEnterBack: () => setActiveChapterId(chapter.id),
          });
        });

        if (prefersReduced) {
          return;
        }

        const rig = cameraRigRef.current;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(rig, {
          posX: 0.45,
          posY: 2.1,
          posZ: 5.4,
          targetX: 0,
          targetY: 2.35,
          targetZ: -1.8,
          manuscriptGlow: 1.5,
          ease: 'none',
          duration: 1,
        })
          .to(rig, {
            posX: -2.15,
            posY: 2.65,
            posZ: 3.15,
            targetX: 0.25,
            targetY: 2.25,
            targetZ: -1.8,
            manuscriptGlow: 1.75,
            ease: 'none',
            duration: 1,
          })
          .to(rig, {
            posX: 2.35,
            posY: 3.55,
            posZ: 4.9,
            targetX: -0.15,
            targetY: 2.1,
            targetZ: -1.7,
            manuscriptGlow: 1.45,
            ease: 'none',
            duration: 1,
          })
          .to(rig, {
            posX: 0,
            posY: 2.45,
            posZ: 6.8,
            targetX: 0,
            targetY: 2.25,
            targetZ: -1.8,
            manuscriptGlow: 1.9,
            ease: 'none',
            duration: 1,
          });
      }, containerRef);
    };

    setupTriggers(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setupTriggers(e.matches);
    const onLoad = () => ScrollTrigger.refresh();
    mq.addEventListener('change', onMqChange);
    window.addEventListener('load', onLoad);

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('load', onLoad);
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Short skippable intro curtain (respects reduced motion & repeat session visits) */}
      <SanctumLoader />

      {/* Persistent lazy-loaded 3D Sanctum backdrop (with static fallback) */}
      <SanctumBackdrop cameraRigRef={cameraRigRef} />

      {/* Top Navigation Header (Desktop & Mobile) */}
      <SiteHeader variant="landing" activeChapterId={activeChapterId} />

      {/* Right-Side Chapter Rail (Desktop) */}
      <aside
        aria-label="Page chapters"
        className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-gutter-md"
      >
        {CHAPTERS.map((chapter) => {
          const active = activeChapterId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={active ? 'location' : undefined}
              className="group flex items-center gap-gutter-sm py-gutter-xs focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted"
            >
              <motion.span
                initial={false}
                animate={{
                  opacity: active ? 1 : 0,
                  x: active ? 0 : 6,
                }}
                transition={{ duration: 0.24, ease: [0.25, 0.1, 0.25, 1] }}
                className={`font-mono text-label-sm uppercase transition-colors group-hover:opacity-100! ${
                  active ? 'text-white' : 'text-on-surface-variant'
                }`}
              >
                {chapter.label}
              </motion.span>
              <motion.span
                initial={false}
                animate={{
                  scale: active ? 1.15 : 1,
                  backgroundColor: active ? '#00C97D' : 'rgba(0,0,0,0)',
                  borderColor: active ? '#00C97D' : '#FFFFFF',
                }}
                transition={{ duration: 0.24, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-2 h-2 rounded-full border group-hover:border-border-muted"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </aside>

      {/* Server-rendered semantic HTML sections */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
