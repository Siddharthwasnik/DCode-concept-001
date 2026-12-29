'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createBasaltStoneTextures,
  createManuscriptTextures,
  createRadialGlowTexture,
} from './textures';
import {
  createCurvedPageGeometry,
  createOilLampGeometry,
  createPillarCapitalGeometry,
  createToranaLintelGeometry,
} from './geometry';
import type { CameraRigState } from '@/lib/cameraRig';
import type { DeviceProfile } from '@/lib/deviceCapabilities';

interface SanctumSceneProps {
  cameraRigRef: React.MutableRefObject<CameraRigState>;
  profile: DeviceProfile;
}

const LAMP_POSITIONS: [number, number, number][] = [
  [-2.35, 0.34, 2.25],
  [2.35, 0.34, 2.25],
  [-2.55, 0.68, 0.85],
  [2.55, 0.68, 0.85],
  [-1.95, 1.02, -0.55],
  [1.95, 1.02, -0.55],
  [-4.1, 0.0, 4.15],
  [4.1, 0.0, 4.15],
];

export function SanctumScene({ cameraRigRef, profile }: SanctumSceneProps) {
  const { enableShadows, enablePostprocessing, particleCount, textureSize, maxAnisotropy } =
    profile;
  const { gl, scene, camera, pointer } = useThree();
  const manuscriptGroupRef = useRef<THREE.Group>(null);
  const auraMeshRef = useRef<THREE.Mesh>(null);
  const flameRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lampLightLeftRef = useRef<THREE.PointLight>(null);
  const lampLightRightRef = useRef<THREE.PointLight>(null);
  const manuscriptLightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const lookTargetVec = useMemo(() => new THREE.Vector3(0, 2.15, -1.5), []);

  // Studio procedural PMREM environment so brushed steel and obsidian reflect cleanly
  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  // Procedural PBR textures & geometries scaled to DeviceProfile
  const assets = useMemo(() => {
    const maxAniso = Math.min(maxAnisotropy, gl.capabilities.getMaxAnisotropy());
    const stone = createBasaltStoneTextures(maxAniso, textureSize);
    const manuscript = createManuscriptTextures(maxAniso);
    const auraTex = createRadialGlowTexture(
      'rgba(255, 255, 255, 0.82)',
      'rgba(200, 200, 200, 0.22)',
      'rgba(0, 0, 0, 0)'
    );
    const dustTex = createRadialGlowTexture(
      'rgba(255, 255, 255, 1)',
      'rgba(210, 210, 210, 0.42)',
      'rgba(0, 0, 0, 0)'
    );

    const capitalGeo = createPillarCapitalGeometry();
    const lampGeo = createOilLampGeometry();
    const lintelGeo = createToranaLintelGeometry();
    const leftPageGeo = createCurvedPageGeometry('left');
    const rightPageGeo = createCurvedPageGeometry('right');

    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    let seed = 9187;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (rand() - 0.5) * 14;
      positions[i * 3 + 1] = 0.2 + rand() * 8.2;
      positions[i * 3 + 2] = -6 + rand() * 14;
      speeds[i] = 0.14 + rand() * 0.28;
      phases[i] = rand() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    return {
      stone,
      manuscript,
      auraTex,
      dustTex,
      capitalGeo,
      lampGeo,
      lintelGeo,
      leftPageGeo,
      rightPageGeo,
      particleGeo,
      speeds,
      phases,
    };
  }, [gl, maxAnisotropy, particleCount, textureSize]);

  // Monochrome obsidian, blackened steel, and crisp white illuminated materials
  const materials = useMemo(() => {
    const stoneDark = new THREE.MeshStandardMaterial({
      color: '#282828',
      map: assets.stone.map,
      bumpMap: assets.stone.bumpMap,
      bumpScale: 0.06,
      roughnessMap: assets.stone.roughnessMap,
      roughness: 0.88,
      metalness: 0.08,
    });

    const stoneFloor = new THREE.MeshStandardMaterial({
      color: '#191919',
      map: assets.stone.map,
      bumpMap: assets.stone.bumpMap,
      bumpScale: 0.04,
      roughnessMap: assets.stone.roughnessMap,
      roughness: 0.72,
      metalness: 0.14,
    });

    const brushedSteel = new THREE.MeshStandardMaterial({
      color: '#b8b8b8',
      roughness: 0.3,
      metalness: 0.88,
    });

    const blackenedIron = new THREE.MeshStandardMaterial({
      color: '#1f1f1f',
      roughness: 0.48,
      metalness: 0.78,
    });

    const silverInlay = new THREE.MeshStandardMaterial({
      color: '#e5e5e5',
      emissive: '#ffffff',
      emissiveIntensity: 0.2,
      roughness: 0.24,
      metalness: 0.9,
    });

    const pageMat = new THREE.MeshStandardMaterial({
      map: assets.manuscript.map,
      emissive: new THREE.Color('#ffffff'),
      emissiveMap: assets.manuscript.emissiveMap,
      emissiveIntensity: 1.35,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    const flameMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.05, 2.05, 2.1),
      toneMapped: false,
    });

    const oilMat = new THREE.MeshStandardMaterial({
      color: '#080808',
      roughness: 0.12,
      metalness: 0.3,
    });

    return {
      stoneDark,
      stoneFloor,
      brushedSteel,
      blackenedIron,
      silverInlay,
      pageMat,
      flameMat,
      oilMat,
    };
  }, [assets]);

  // Dispose GPU resources on unmount
  useEffect(() => {
    return () => {
      assets.stone.dispose();
      assets.manuscript.dispose();
      assets.auraTex.dispose();
      assets.dustTex.dispose();
      assets.capitalGeo.dispose();
      assets.lampGeo.dispose();
      assets.lintelGeo.dispose();
      assets.leftPageGeo.dispose();
      assets.rightPageGeo.dispose();
      assets.particleGeo.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [assets, materials]);

  // Animation loop: ScrollTrigger camera damping + breathing manuscript + flickering lamps + drifting dust
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const rig = cameraRigRef.current;

    const parallaxX = pointer.x * 0.42;
    const parallaxY = pointer.y * 0.22;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      rig.posX + parallaxX,
      3.8,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      rig.posY + parallaxY,
      3.8,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(camera.position.z, rig.posZ, 3.8, dt);

    lookTargetVec.x = THREE.MathUtils.damp(lookTargetVec.x, rig.targetX, 4.2, dt);
    lookTargetVec.y = THREE.MathUtils.damp(lookTargetVec.y, rig.targetY, 4.2, dt);
    lookTargetVec.z = THREE.MathUtils.damp(lookTargetVec.z, rig.targetZ, 4.2, dt);
    camera.lookAt(lookTargetVec);

    if (manuscriptGroupRef.current) {
      manuscriptGroupRef.current.position.y = 2.38 + Math.sin(t * 1.15) * 0.06;
      manuscriptGroupRef.current.rotation.z = Math.sin(t * 0.7) * 0.015;
    }

    materials.pageMat.emissiveIntensity =
      rig.manuscriptGlow + Math.sin(t * 1.8) * 0.14;

    if (manuscriptLightRef.current) {
      manuscriptLightRef.current.intensity = 6.0 + Math.sin(t * 2.1) * 0.45;
    }

    if (auraMeshRef.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.045;
      auraMeshRef.current.scale.set(s, s, 1);
    }

    flameRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const flicker =
        1 + Math.sin(t * 9.5 + i * 2.1) * 0.1 + Math.sin(t * 17.3 + i * 1.3) * 0.05;
      mesh.scale.set(0.95 + Math.sin(t * 11 + i) * 0.04, flicker, 1);
      mesh.rotation.z = Math.sin(t * 7.2 + i * 1.7) * 0.06;
    });

    const lightFlicker = 1 + Math.sin(t * 8.4) * 0.1 + Math.sin(t * 14.1) * 0.04;
    if (lampLightLeftRef.current) lampLightLeftRef.current.intensity = 3.0 * lightFlicker;
    if (lampLightRightRef.current) {
      lampLightRightRef.current.intensity = 3.0 * (1 + Math.sin(t * 7.8 + 1.4) * 0.1);
    }

    if (particlesRef.current) {
      const attr = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = attr.getY(i) + assets.speeds[i] * dt;
        const x = attr.getX(i) + Math.sin(t * 0.4 + assets.phases[i]) * 0.08 * dt;
        if (y > 8.4) y = 0.25;
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <>
      <color attach="background" args={['#000000']} />
      <fogExp2 attach="fog" args={['#000000', 0.056]} />

      {/* Subtle ambient lift preserving deep black shadows */}
      <hemisphereLight args={['#4a4a4a', '#000000', 0.35]} />

      {/* Pure white key light */}
      <directionalLight
        position={[4.5, 9, 6]}
        intensity={1.55}
        color="#FFFFFF"
        castShadow={enableShadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-9, 9, 9, -9, 1, 28]} />
      </directionalLight>

      {/* Faint separated #CC3366 and #00C97D rim lights tracing the Torana silhouettes */}
      <directionalLight position={[-6.5, 4.5, -8.5]} intensity={0.48} color="#CC3366" />
      <directionalLight position={[6.5, 4.2, -8.0]} intensity={0.45} color="#00C97D" />

      {/* Dynamic pure white lights from manuscript & flanking oil lamps */}
      <pointLight
        ref={manuscriptLightRef}
        position={[0, 2.85, -1.35]}
        color="#FFFFFF"
        intensity={6.0}
        distance={14}
        decay={2}
      />
      <pointLight
        ref={lampLightLeftRef}
        position={[-2.4, 1.35, 1.4]}
        color="#E6E6E6"
        intensity={3.0}
        distance={9}
        decay={2}
      />
      <pointLight
        ref={lampLightRightRef}
        position={[2.4, 1.35, 1.4]}
        color="#E6E6E6"
        intensity={3.0}
        distance={9}
        decay={2}
      />

      {/* Sanctuary Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow={enableShadows}
        material={materials.stoneFloor}
      >
        <planeGeometry args={[48, 48]} />
      </mesh>

      {/* Stepped Sanctum Platform */}
      <group position={[0, 0, -1.2]}>
        <mesh position={[0, 0.17, 1.2]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[10.4, 0.34, 7.8]} />
        </mesh>
        <mesh position={[0, 0.51, 0.45]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[8.2, 0.34, 6.2]} />
        </mesh>
        <mesh position={[0, 0.85, -0.35]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[6.1, 0.34, 4.6]} />
        </mesh>

        {/* Approach stone steps */}
        <mesh position={[0, 0.17, 3.6]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[3.4, 0.34, 1.1]} />
        </mesh>
        <mesh position={[0, 0.51, 2.3]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[3.2, 0.34, 1.1]} />
        </mesh>
        <mesh position={[0, 0.85, 1.0]} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[3.0, 0.34, 1.1]} />
        </mesh>
      </group>

      {/* Monumental Torana Gateway Arch */}
      <group position={[0, 0, 1.6]}>
        {[-3.45, 3.45].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.55, 0]} castShadow={enableShadows} receiveShadow={enableShadows} material={materials.stoneDark}>
              <boxGeometry args={[1.65, 1.1, 1.65]} />
            </mesh>
            <mesh position={[0, 1.16, 0]} material={materials.blackenedIron}>
              <boxGeometry args={[1.45, 0.14, 1.45]} />
            </mesh>
            <mesh position={[0, 3.25, 0]} castShadow={enableShadows} receiveShadow={enableShadows} material={materials.stoneDark}>
              <cylinderGeometry args={[0.48, 0.58, 4.05, 12]} />
            </mesh>
            <mesh position={[0, 2.1, 0]} material={materials.silverInlay}>
              <cylinderGeometry args={[0.56, 0.56, 0.08, 16]} />
            </mesh>
            <mesh position={[0, 4.15, 0]} material={materials.silverInlay}>
              <cylinderGeometry args={[0.51, 0.51, 0.08, 16]} />
            </mesh>
            <mesh
              position={[0, 5.18, 0]}
              geometry={assets.capitalGeo}
              castShadow={enableShadows}
              material={materials.stoneDark}
            />
          </group>
        ))}

        <mesh
          position={[0, 6.55, 0]}
          geometry={assets.lintelGeo}
          castShadow={enableShadows}
          receiveShadow={enableShadows}
          material={materials.stoneDark}
        />

        {/* Crisp white/silver architrave inlay strip */}
        <mesh position={[0, 6.2, 0.84]} material={materials.silverInlay}>
          <boxGeometry args={[8.4, 0.06, 0.05]} />
        </mesh>

        {[-6.8, 6.8].map((x) => (
          <mesh key={x} position={[x, 3.8, -0.3]} material={materials.stoneDark}>
            <boxGeometry args={[4.4, 7.6, 1.4]} />
          </mesh>
        ))}
      </group>

      {/* Inner Garbhagriha Colonnade framing the manuscript */}
      <group position={[0, 0, -4.4]}>
        {[-2.35, 2.35].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 2.9, 0]} material={materials.stoneDark}>
              <boxGeometry args={[0.92, 5.8, 0.92]} />
            </mesh>
            <mesh position={[0, 3.1, 0.48]} material={materials.silverInlay}>
              <boxGeometry args={[0.06, 3.4, 0.04]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 5.95, 0]} material={materials.stoneDark}>
          <boxGeometry args={[6.4, 0.85, 1.1]} />
        </mesh>
        <mesh position={[0, 3.4, -1.3]} material={materials.stoneDark}>
          <boxGeometry args={[12, 8.2, 0.8]} />
        </mesh>
        <mesh position={[0, 3.15, -0.84]} material={materials.blackenedIron}>
          <boxGeometry args={[3.4, 4.6, 0.14]} />
        </mesh>
        <mesh position={[0, 3.15, -0.78]} material={materials.stoneFloor}>
          <boxGeometry args={[2.8, 4.0, 0.12]} />
        </mesh>
      </group>

      {/* Distant flanking temple colonnade pillars fading into black fog */}
      {[-8.2, -5.2, 5.2, 8.2].map((x) => (
        <group key={`col-${x}`} position={[x, 0, -2.5]}>
          <mesh position={[0, 3.5, 0]} material={materials.stoneDark}>
            <cylinderGeometry args={[0.42, 0.5, 7, 10]} />
          </mesh>
          <mesh position={[0, 6.2, 0]} geometry={assets.capitalGeo} material={materials.stoneDark} />
        </group>
      ))}

      {/* Central Altar Pedestal & Glowing White Manuscript */}
      <group position={[0, 1.02, -1.8]}>
        <mesh position={[0, 0.2, 0]} castShadow={enableShadows} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[2.55, 0.4, 1.65]} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow={enableShadows} receiveShadow={enableShadows} material={materials.stoneDark}>
          <boxGeometry args={[2.1, 0.36, 1.32]} />
        </mesh>
        <mesh position={[0, 0.79, 0]} material={materials.silverInlay}>
          <boxGeometry args={[2.22, 0.06, 1.4]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} material={materials.stoneDark}>
          <boxGeometry args={[2.28, 0.16, 1.46]} />
        </mesh>

        {/* Crossed blackened steel manuscript stand */}
        <group position={[0, 1.18, 0]}>
          <mesh rotation={[0, 0, 0.45]} material={materials.blackenedIron}>
            <boxGeometry args={[1.05, 0.07, 0.72]} />
          </mesh>
          <mesh rotation={[0, 0, -0.45]} material={materials.blackenedIron}>
            <boxGeometry args={[1.05, 0.07, 0.72]} />
          </mesh>
        </group>

        {/* Soft volumetric white aura behind the manuscript */}
        <mesh ref={auraMeshRef} position={[0, 1.85, -0.65]}>
          <planeGeometry args={[5.4, 4.4]} />
          <meshBasicMaterial
            map={assets.auraTex}
            transparent
            opacity={0.62}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Floating Open Glowing Manuscript */}
      <group
        ref={manuscriptGroupRef}
        position={[0, 2.38, -1.8]}
        rotation={[-0.78, 0, 0]}
      >
        <mesh position={[0, 0, -0.02]} material={materials.brushedSteel}>
          <cylinderGeometry args={[0.045, 0.045, 1.28, 12]} />
        </mesh>
        <mesh
          position={[-0.48, 0, 0]}
          geometry={assets.leftPageGeo}
          material={materials.pageMat}
        />
        <mesh
          position={[0.48, 0, 0]}
          geometry={assets.rightPageGeo}
          material={materials.pageMat}
        />
      </group>

      {/* Brushed Steel & Blackened Iron Oil Lamps */}
      {LAMP_POSITIONS.map(([x, y, z], index) => (
        <group key={`lamp-${index}`} position={[x, y, z]}>
          <mesh
            geometry={assets.lampGeo}
            castShadow={enableShadows}
            material={materials.brushedSteel}
          />
          <mesh position={[0, 0.43, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.oilMat}>
            <circleGeometry args={[0.21, 16]} />
          </mesh>
          <mesh
            ref={(el) => {
              flameRefs.current[index] = el;
            }}
            position={[0, 0.56, 0.02]}
            material={materials.flameMat}
          >
            <coneGeometry args={[0.065, 0.24, 10]} />
          </mesh>
        </group>
      ))}

      {/* Floating Silver-White Dust Motes */}
      <points ref={particlesRef} geometry={assets.particleGeo} frustumCulled={false}>
        <pointsMaterial
          map={assets.dustTex}
          color="#e8e8e8"
          size={0.13}
          sizeAttenuation
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Postprocessing Pipeline: Subtle Bloom, Film Grain, Vignette (GPU only) */}
      {enablePostprocessing && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.9}
            intensity={0.44}
            radius={0.58}
          />
          <Noise opacity={0.048} />
          <Vignette offset={0.28} darkness={0.65} />
        </EffectComposer>
      )}
    </>
  );
}
