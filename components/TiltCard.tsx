'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle Framer Motion pointer tilt wrapper for fine-pointer desktop cards.
 * Disabled on touch devices and when prefers-reduced-motion is active.
 */
export function TiltCard({ children, className = '' }: TiltCardProps) {
  const [canTilt, setCanTilt] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 260,
    damping: 26,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 260,
    damping: 26,
    mass: 0.4,
  });

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanTilt(fineMq.matches && !reducedMq.matches);
    update();
    fineMq.addEventListener('change', update);
    reducedMq.addEventListener('change', update);
    return () => {
      fineMq.removeEventListener('change', update);
      reducedMq.removeEventListener('change', update);
    };
  }, []);

  if (!canTilt) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      style={{
        perspective: 900,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(px);
        mouseY.set(py);
      }}
      onPointerLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
