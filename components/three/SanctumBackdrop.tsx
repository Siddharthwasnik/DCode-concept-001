'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { getDeviceProfile, type DeviceProfile } from '@/lib/deviceCapabilities';
import type { CameraRigState } from '@/lib/cameraRig';

const LazySanctumCanvas = dynamic(() => import('./SanctumCanvas'), {
  ssr: false,
  loading: () => null,
});

interface SanctumBackdropProps {
  cameraRigRef: React.MutableRefObject<CameraRigState>;
}

/**
 * Renders the static temple sanctum image immediately for instant LCP, reduced-motion,
 * or weak-device fallback. Lazily mounts the interactive R3F 3D scene when capable
 * and pauses rendering when the tab is hidden or the container is off-screen.
 */
export function SanctumBackdrop({ cameraRigRef }: SanctumBackdropProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState<DeviceProfile | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    setProfile(getDeviceProfile());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMqChange = () => setProfile(getDeviceProfile());
    mq.addEventListener('change', onMqChange);

    const onVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === 'visible');
    };
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);

    let observer: IntersectionObserver | undefined;
    if (wrapperRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInView(entry.isIntersecting);
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(wrapperRef.current);
    }

    return () => {
      mq.removeEventListener('change', onMqChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
    };
  }, []);

  const show3D = Boolean(profile?.canRender3D);
  const isActive = isPageVisible && isInView;

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-surface"
      aria-hidden="true"
    >
      {/* Static compressed fallback image (WebP + JPG) for instant LCP, weak devices & reduced motion */}
      <picture>
        <source srcSet="/images/hero_sanctum.webp" type="image/webp" />
        <img
          src="/images/hero_sanctum.jpg"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            show3D && canvasReady ? 'opacity-0' : 'opacity-90'
          }`}
        />
      </picture>

      {/* Lazily loaded 3D sanctum canvas */}
      {show3D && profile && (
        <div
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <LazySanctumCanvas
            cameraRigRef={cameraRigRef}
            profile={profile}
            isActive={isActive}
            onReady={() => setCanvasReady(true)}
          />
        </div>
      )}

      {/* Atmospheric scrim preserving crisp text legibility across all chapters */}
      <div className="hero-scrim absolute inset-0" />
    </div>
  );
}
