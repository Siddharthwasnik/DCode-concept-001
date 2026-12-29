'use client';

import { Component, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { SanctumScene } from './SanctumScene';
import type { CameraRigState } from '@/lib/cameraRig';
import type { DeviceProfile } from '@/lib/deviceCapabilities';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SanctumCanvasProps {
  cameraRigRef: React.MutableRefObject<CameraRigState>;
  profile: DeviceProfile;
  isActive: boolean;
  onReady?: () => void;
}

export default function SanctumCanvas({
  cameraRigRef,
  profile,
  isActive,
  onReady,
}: SanctumCanvasProps) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return null;
  }

  return (
    <CanvasErrorBoundary fallback={null}>
      <Canvas
        frameloop={isActive ? 'always' : 'demand'}
        shadows={profile.enableShadows}
        dpr={profile.dpr}
        camera={{ fov: 42, near: 0.1, far: 80, position: [0, 2.35, 10.2] }}
        gl={{
          antialias: !profile.isSoftwareGl && !profile.isMobile,
          powerPreference: profile.isMobile ? 'default' : 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            false
          );
          onReady?.();
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <SanctumScene cameraRigRef={cameraRigRef} profile={profile} />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
