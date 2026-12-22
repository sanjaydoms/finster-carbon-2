import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

const STRAND_COUNT = 28;

/**
 * Recovered Steel: precision brushed metallic bead wires & structural strands
 * emerging from the carbon matrix and locking into an architectural metallic lattice.
 */
export function RecoveredSteelMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const strandsRef = useRef<(THREE.Mesh | null)[]>([]);
  const ringsRef = useRef<THREE.Group>(null);
  const textures = useMemo(() => getProceduralTextures(), []);

  const strandGeometries = useMemo(() => {
    return Array.from({ length: STRAND_COUNT }, (_, idx) => {
      const points: THREE.Vector3[] = [];
      const segments = 32;
      const baseAngle = (idx / STRAND_COUNT) * Math.PI * 2;
      const twistRate = 1.6 + (idx % 4) * 0.35;
      const radiusBase = 0.85 + (idx % 3) * 0.24;

      for (let j = 0; j <= segments; j++) {
        const u = j / segments;
        const angle = baseAngle + u * Math.PI * twistRate;
        const r = radiusBase + Math.sin(u * Math.PI) * 0.32;
        const x = Math.cos(angle) * r;
        const y = (u - 0.5) * 2.25;
        const z = Math.sin(angle) * r;
        points.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.TubeGeometry(curve, 48, 0.017 + (idx % 3) * 0.004, 8, false);
    });
  }, []);

  const brushedSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#c8ccd4'),
        metalness: 0.96,
        roughness: 0.21,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.012,
        envMapIntensity: 1.5,
        transparent: true,
        opacity: 1,
      }),
    [textures]
  );

  const darkBeadSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#7f848e'),
        metalness: 0.92,
        roughness: 0.3,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.015,
        envMapIntensity: 1.35,
        transparent: true,
        opacity: 1,
      }),
    [textures]
  );

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const t = scrollState.transformProgress;
    // Item 02 (t = 0.25): uncoils across t = 0.13..0.24, peaks 0.24..0.38, unspools outward 0.38..0.48
    const fadeIn = THREE.MathUtils.smoothstep(t, 0.13, 0.23);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.38, 0.49);
    const weight = fadeIn * fadeOut;

    group.visible = scrollState.canvasMode === 'hero-transform' && weight > 0.01;
    if (!group.visible) return;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;
    const uncoilIn = THREE.MathUtils.smoothstep(t, 0.14, 0.25);
    const unspoolOut = THREE.MathUtils.smoothstep(t, 0.37, 0.49);

    brushedSteelMat.opacity = weight;
    darkBeadSteelMat.opacity = weight;

    group.rotation.y = time * 0.18 + t * 5.6 + scrollState.smoothMouseX * 0.28;
    group.rotation.x = 0.24 + (t - 0.25) * 1.1 + scrollState.smoothMouseY * 0.22;
    group.scale.setScalar((scrollState.isMobile ? 0.78 : 1.04) * (0.45 + uncoilIn * 0.55));

    for (let i = 0; i < STRAND_COUNT; i++) {
      const m = strandsRef.current[i];
      if (!m) continue;
      const angle = (i / STRAND_COUNT) * Math.PI * 2;
      // Start tightly coiled near center (uncoilIn = 0), lock into architectural lattice (1), then expand outward as Steel sheds into Crumb Rubber
      const radialScale = 0.25 + uncoilIn * 0.75 + unspoolOut * 1.45;
      m.position.set(
        Math.cos(angle) * (radialScale - 1) * 0.95,
        0,
        Math.sin(angle) * (radialScale - 1) * 0.95
      );
      m.rotation.y = (1 - uncoilIn) * 1.8 * (i % 2 === 0 ? 1 : -1) + unspoolOut * 1.6;
      m.scale.set(1, (0.25 + uncoilIn * 0.75) * (1 - unspoolOut * 0.35), 1);
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.x = time * 0.15 + uncoilIn * 1.4;
      ringsRef.current.rotation.z = -time * 0.22 - unspoolOut * 1.8;
      ringsRef.current.scale.setScalar(0.35 + uncoilIn * 0.65 + unspoolOut * 0.85);
    }
  });

  return (
    <group ref={groupRef}>
      {strandGeometries.map((geom, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            strandsRef.current[idx] = el;
          }}
          geometry={geom}
          material={idx % 3 === 0 ? darkBeadSteelMat : brushedSteelMat}
        />
      ))}

      {/* Precision structural steel bead rings */}
      <group ref={ringsRef}>
        <mesh material={brushedSteelMat} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.18, 0.028, 16, 96]} />
        </mesh>
        <mesh material={darkBeadSteelMat} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[0.98, 0.022, 16, 96]} />
        </mesh>
        <mesh material={brushedSteelMat} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1.32, 0.016, 16, 96]} />
        </mesh>
      </group>
    </group>
  );
}
