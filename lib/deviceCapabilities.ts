export interface DeviceProfile {
  canRender3D: boolean;
  prefersReducedMotion: boolean;
  isWeakDevice: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
  enableShadows: boolean;
  enablePostprocessing: boolean;
  particleCount: number;
  textureSize: number;
  maxAnisotropy: number;
  dpr: [number, number];
}

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

export function getDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      canRender3D: false,
      prefersReducedMotion: false,
      isWeakDevice: false,
      isSoftwareGl: false,
      isMobile: false,
      enableShadows: false,
      enablePostprocessing: false,
      particleCount: 60,
      textureSize: 256,
      maxAnisotropy: 2,
      dpr: [1, 1],
    };
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isSmallViewport = window.matchMedia('(max-width: 768px)').matches;
  const isMobile = isCoarsePointer || isSmallViewport;

  const hasWebGL = detectWebGLSupport();
  const isSoftwareGl = hasWebGL ? detectSoftwareGl() : true;

  const nav = navigator as NavigatorWithHints;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 4;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const saveData = Boolean(nav.connection?.saveData);

  const isWeakDevice = !isSoftwareGl && (cores <= 2 || memory <= 2 || saveData);
  const canRender3D = hasWebGL && !prefersReducedMotion && !isWeakDevice;

  const reducedEffects = isMobile || isSoftwareGl;

  return {
    canRender3D,
    prefersReducedMotion,
    isWeakDevice,
    isSoftwareGl,
    isMobile,
    enableShadows: canRender3D && !reducedEffects,
    enablePostprocessing: canRender3D && !reducedEffects,
    particleCount: reducedEffects ? 64 : 180,
    textureSize: reducedEffects ? 256 : 512,
    maxAnisotropy: reducedEffects ? 2 : 8,
    dpr: isSoftwareGl ? [1, 1] : isMobile ? [1, 1.5] : [1, 2],
  };
}
