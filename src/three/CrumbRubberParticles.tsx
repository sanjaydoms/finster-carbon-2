import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

/**
 * Crumb Rubber: thousands of multi-sized irregular vulcanized rubber granules
 * cascading toward the camera, tumbling in 3D, and settling into a dense kinetic formation.
 */
export function CrumbRubberParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const textures = useMemo(() => getProceduralTextures(), []);

  const maxCount = 2200;

  const granuleData = useMemo(() => {
    const arr = new Float32Array(maxCount * 10);
    for (let i = 0; i < maxCount; i++) {
      const u = ((i * 0.6180339887) % 1) * 2 - 1;
      const theta = i * 2.3999632297;
      const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));

      // Dense sculpted formation target (faceted vulcanized cluster)
      const r = 0.55 + Math.cbrt((i % 73) / 73) * 0.92;
      const tx = r * sinPhi * Math.cos(theta);
      const ty = r * u * 0.85;
      const tz = r * sinPhi * Math.sin(theta);

      // Cohesive centrifugal ring origin matching expanding Steel wire radius (r ~ 2.1..2.8)
      const rRing = 2.0 + ((i * 7) % 19) * 0.05;
      const sx = rRing * sinPhi * Math.cos(theta + 2.2);
      const sy = rRing * u * 1.15;
      const sz = rRing * sinPhi * Math.sin(theta + 2.2);

      const b = i * 10;
      arr[b] = tx;
      arr[b + 1] = ty;
      arr[b + 2] = tz;
      arr[b + 3] = sx;
      arr[b + 4] = sy;
      arr[b + 5] = sz;
      arr[b + 6] = 0.022 + ((i * 5) % 13) * 0.0036; // base size
      arr[b + 7] = 0.7 + ((i * 3) % 7) * 0.12; // aspect X
      arr[b + 8] = 0.6 + ((i * 9) % 7) * 0.11; // aspect Y
      arr[b + 9] = (i % 100) * 0.0628; // rotation phase
    }
    return arr;
  }, []);

  const crumbMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#222428'),
        roughness: 0.84,
        metalness: 0.06,
        bumpMap: textures.rubberGranuleBumpMap,
        bumpScale: 0.03,
        envMapIntensity: 0.95,
        transparent: true,
        opacity: 1,
      }),
    [textures]
  );

  useFrame((state) => {
    const group = groupRef.current;
    const mesh = instancedRef.current;
    if (!group || !mesh) return;

    const t = scrollState.transformProgress;
    // Item 03 (t = 0.50): swirls in across t = 0.37..0.49, peaks 0.49..0.63, disperses outward into Steel Shots 0.63..0.74
    const fadeIn = THREE.MathUtils.smoothstep(t, 0.37, 0.47);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.63, 0.74);
    const weight = fadeIn * fadeOut;

    group.visible = scrollState.canvasMode === 'hero-transform' && weight > 0.01;
    if (!group.visible) return;

    const count = scrollState.isMobile ? 850 : maxCount;
    mesh.count = count;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;
    const settle = THREE.MathUtils.smoothstep(t, 0.38, 0.51);
    const expandOut = THREE.MathUtils.smoothstep(t, 0.62, 0.74);
    const vortex = Math.sin(settle * Math.PI);

    crumbMat.opacity = weight;

    group.rotation.y = time * 0.14 + t * 5.0 + scrollState.smoothMouseX * 0.24;
    group.rotation.x = (t - 0.50) * 1.1 + scrollState.smoothMouseY * 0.14;
    group.scale.setScalar((scrollState.isMobile ? 0.84 : 1.08) * (1 + expandOut * 0.65));

    for (let i = 0; i < count; i++) {
      const b = i * 10;
      const tx = granuleData[b];
      const ty = granuleData[b + 1];
      const tz = granuleData[b + 2];
      const sx = granuleData[b + 3];
      const sy = granuleData[b + 4];
      const sz = granuleData[b + 5];
      const size = granuleData[b + 6];
      const ax = granuleData[b + 7];
      const ay = granuleData[b + 8];
      const phase = granuleData[b + 9];

      let x = THREE.MathUtils.lerp(sx, tx, settle) + Math.sin(time + phase) * 0.015;
      let y = THREE.MathUtils.lerp(sy, ty, settle) + Math.cos(time * 0.9 + phase) * 0.015;
      let z = THREE.MathUtils.lerp(sz, tz, settle) + vortex * 0.55;

      if (vortex > 0.001) {
        const angle = vortex * 2.2 + phase * 0.2;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const rx = x * cosA - z * sinA;
        const rz = x * sinA + z * cosA;
        x = rx;
        z = rz;
      }

      dummy.position.set(x, y, z);
      dummy.rotation.set(
        phase + time * (0.75 - settle * 0.5),
        phase * 1.3 + time * 0.4,
        phase * 0.8
      );
      dummy.scale.set(size * ax * (0.6 + weight * 0.4), size * ay * (0.6 + weight * 0.4), size * (0.6 + weight * 0.4));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, maxCount]}
        material={crumbMat}
      >
        <dodecahedronGeometry args={[1, 0]} />
      </instancedMesh>
    </group>
  );
}
