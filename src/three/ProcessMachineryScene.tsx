import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

/**
 * 3D Industrial Recovery Journey for Chapter 7 ("ENGINEERED THROUGH TRANSFORMATION").
 * Renders an architectural sequence of 5 industrial stages along the Z/X axis:
 * 01 Collection Conveyor -> 02 Sorting Gate -> 03 Oxygen-Free Pyrolysis Reactor ->
 * 04 Magnetic & Condensation Separator -> 05 Four-Stream Industrial Output Manifold.
 */
export function ProcessMachineryScene() {
  const groupRef = useRef<THREE.Group>(null);
  const rollersRef = useRef<(THREE.Mesh | null)[]>([]);
  const drumRef = useRef<THREE.Mesh>(null);
  const separatorRef = useRef<THREE.Group>(null);
  const textures = useMemo(() => getProceduralTextures(), []);

  const steelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#aeb3bc'),
        metalness: 0.9,
        roughness: 0.28,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.01,
      }),
    [textures]
  );

  const darkGraphiteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#232529'),
        metalness: 0.45,
        roughness: 0.55,
      }),
    []
  );

  const accentVioletMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#6B5CE7'),
        metalness: 0.35,
        roughness: 0.35,
        emissive: new THREE.Color('#6B5CE7'),
        emissiveIntensity: 0.35,
      }),
    []
  );

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const active = scrollState.canvasMode === 'process';
    group.visible = active;
    if (!active) return;

    const p = scrollState.processProgress;
    const t = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;

    // Slide the 5-station industrial assembly smoothly across the viewport as visitor scrolls
    const targetX = THREE.MathUtils.lerp(4.2, -4.2, p);
    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 0.08);
    group.position.y = scrollState.isMobile ? 0.55 : -0.15;
    group.rotation.y = -0.18 + scrollState.smoothMouseX * 0.1;
    group.rotation.x = 0.12 + scrollState.smoothMouseY * 0.06;
    group.scale.setScalar(scrollState.isMobile ? 0.62 : 0.88);

    // Conveyor rollers rotation
    for (let i = 0; i < rollersRef.current.length; i++) {
      const r = rollersRef.current[i];
      if (r) r.rotation.z = -t * 1.8;
    }

    // Oxygen-free pyrolysis kiln rotation
    if (drumRef.current) {
      drumRef.current.rotation.x = t * 0.45;
    }

    // Magnetic & cyclone separator rotation
    if (separatorRef.current) {
      separatorRef.current.rotation.y = t * 0.8;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Continuous Base Conveyor Rail */}
      <mesh position={[0, -0.75, 0]} material={darkGraphiteMat}>
        <boxGeometry args={[12.5, 0.12, 1.4]} />
      </mesh>

      {/* Stage 01: Tyre Collection Feed & Rollers */}
      <group position={[-4.6, 0, 0]}>
        {[-0.6, -0.2, 0.2, 0.6].map((offset, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              rollersRef.current[idx] = el;
            }}
            position={[offset, -0.58, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={steelMat}
          >
            <cylinderGeometry args={[0.09, 0.09, 1.25, 16]} />
          </mesh>
        ))}
        {/* Incoming Tyre Silhouettes */}
        <mesh position={[-0.35, -0.12, 0]} rotation={[0.2, 0.4, 0]} material={darkGraphiteMat}>
          <torusGeometry args={[0.36, 0.13, 16, 36]} />
        </mesh>
        <mesh position={[0.45, -0.02, 0.05]} rotation={[-0.15, 0.1, 0]} material={darkGraphiteMat}>
          <torusGeometry args={[0.36, 0.13, 16, 36]} />
        </mesh>
      </group>

      {/* Stage 02: Sorting & Mechanical Preparation Arch */}
      <group position={[-2.3, 0, 0]}>
        <mesh position={[0, 0.2, 0]} material={steelMat}>
          <boxGeometry args={[0.9, 1.5, 1.35]} />
        </mesh>
        <mesh position={[0, 0.2, 0.69]} material={accentVioletMat}>
          <boxGeometry args={[0.7, 0.04, 0.04]} />
        </mesh>
        <mesh position={[0, -0.45, 0]} material={darkGraphiteMat}>
          <cylinderGeometry args={[0.32, 0.32, 1.1, 20]} />
        </mesh>
      </group>

      {/* Stage 03: Oxygen-Free Thermal Pyrolysis Reactor Drum */}
      <group position={[0, 0.1, 0]}>
        <mesh ref={drumRef} rotation={[0, 0, Math.PI / 2]} material={steelMat}>
          <cylinderGeometry args={[0.66, 0.66, 2.2, 32]} />
        </mesh>
        {/* Thermal jacket rings */}
        {[-0.75, 0, 0.75].map((xPos, i) => (
          <mesh key={i} position={[xPos, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={darkGraphiteMat}>
            <torusGeometry args={[0.72, 0.05, 12, 36]} />
          </mesh>
        ))}
        {/* Syngas recirculation & 850C thermal oxidizer riser */}
        <mesh position={[0, 0.95, -0.25]} material={steelMat}>
          <cylinderGeometry args={[0.16, 0.16, 0.85, 20]} />
        </mesh>
        <mesh position={[0, 1.35, -0.25]} material={accentVioletMat}>
          <torusGeometry args={[0.19, 0.02, 10, 24]} />
        </mesh>
      </group>

      {/* Stage 04: Magnetic Steel & Condensation Separator */}
      <group position={[2.45, 0, 0]} ref={separatorRef}>
        <mesh position={[0, 0.25, 0]} material={steelMat}>
          <cylinderGeometry args={[0.45, 0.18, 1.35, 24]} />
        </mesh>
        <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={accentVioletMat}>
          <torusGeometry args={[0.52, 0.022, 12, 36]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkGraphiteMat}>
          <torusGeometry args={[0.38, 0.06, 12, 32]} />
        </mesh>
      </group>

      {/* Stage 05: Four-Stream Industrial Output Manifold */}
      <group position={[4.6, 0, 0]}>
        {[-0.45, -0.15, 0.15, 0.45].map((zOff, idx) => (
          <group key={idx} position={[0, -0.15, zOff]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={steelMat}>
              <cylinderGeometry args={[0.07, 0.07, 1.4, 16]} />
            </mesh>
            <mesh position={[0.72, 0, 0]} material={idx === 1 ? accentVioletMat : darkGraphiteMat}>
              <sphereGeometry args={[0.11, 16, 16]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
