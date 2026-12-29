import { useGLTF } from '@react-three/drei';

/**
 * Shared Draco decoder path for optional compressed GLTF/GLB assets.
 * The default sanctum scene uses zero-404 procedural PBR geometry built in code;
 * pass a hosted compressed .glb URL here when replacing any procedural module.
 */
export const DRACO_DECODER_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

export function useCompressedModel(url: string) {
  return useGLTF(url, DRACO_DECODER_PATH);
}

export function preloadCompressedModel(url: string): void {
  useGLTF.preload(url, DRACO_DECODER_PATH);
}
