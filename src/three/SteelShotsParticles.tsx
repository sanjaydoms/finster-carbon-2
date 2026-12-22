import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

/**
 * Steel Shots: 1,600 high-density spherical metallic shot pellets
 * emerging from the Crumb Rubber stage, colliding in a crisp orbital lattice,
 * and reflecting architectural studio light with polished steel precision.
 */
export function SteelShotsParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const textures = useMemo(() => getProceduralTextures(), []);

  const maxCount = 1600;

  const shotData = useMemo(() => {
    const arr = new Float32Array(maxCount * 8);
    for (let i = 0; i < maxCount; i++) {
      const u = ((i * 0.6180339887) % 1) * 2 - 1;
      const theta = i * 2.3999632297;
      const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));

      // Tightly packed spherical shot cluster
      const rCore = 0.25 + Math.cbrt((i % 89) / 89) * 1.05;
      const tx = rCore * sinPhi * Math.cos(theta);
      const ty = rCore * u;
      const tz = rCore * sinPhi * Math.sin(theta);

      // Expanding outer orbital shell origin
      const rOuter = 2.1 + ((i * 17) % 23) * 0.05;
      const sx = rOuter * sinPhi * Math.cos(theta + 1.8);
      const sy = rOuter * u;
      const sz = rOuter * sinPhi * Math.sin(theta + 1.8);

      const b = i * 8;
      arr[b] = tx;
      arr[b + 1] = ty;
      arr[b + 2] = tz;
      arr[b + 3] = sx;
      arr[b + 4] = sy;
      arr[b + 5] = sz;
      arr[b + 6] = 0.022 + ((i * 7) % 11) * 0.0032; // varied spherical shot diameters
      arr[b + 7] = (i % 360) * 0.01745;
    }
    return arr;
  }, []);

  const steelShotMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#cfd4dc'),
        metalness: 0.96,
        roughness: 0.16,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.008,
        envMapIntensity: 1.65,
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
    // Active window: 0.62 .. 0.95 (peaking at item 04: t = 0.75)
    const fadeIn = THREE.MathUtils.smoothstep(t, 0.62, 0.72);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.85, 0.95);
    const weight = fadeIn * fadeOut;

    group.visible = scrollState.canvasMode === 'hero-transform' && weight > 0.01;
    if (!group.visible) return;

    const count = scrollState.isMobile ? 650 : maxCount;
    mesh.count = count;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;
    const settle = THREE.MathUtils.smoothstep(t, 0.64, 0.76);
    const meltOut = THREE.MathUtils.smoothstep(t, 0.85, 0.95);
    const swirl = Math.sin(settle * Math.PI);

    steelShotMat.opacity = weight;

    group.rotation.y = time * 0.16 + t * 5.2 + scrollState.smoothMouseX * 0.24;
    group.rotation.x = (t - 0.75) * 1.1 + scrollState.smoothMouseY * 0.16;
    group.scale.setScalar((scrollState.isMobile ? 0.84 : 1.08) * (1 - meltOut * 0.35));

    for (let i = 0; i < count; i++) {
      const b = i * 8;
      const tx = shotData[b];
      const ty = shotData[b + 1];
      const tz = shotData[b + 2];
      const sx = shotData[b + 3];
      const sy = shotData[b + 4];
      const sz = shotData[b + 5];
      const radius = shotData[b + 6];
      const phase = shotData[b + 7];

      let x = THREE.MathUtils.lerp(sx, tx, settle);
      let y = THREE.MathUtils.lerp(sy, ty, settle);
      let z = THREE.MathUtils.lerp(sz, tz, settle);

      // Orbital swirl during entry + inward collapse as Steel Shots transition to Tire Pyrolysis Oil
      if (swirl > 0.001) {
        const ang = swirl * 2.0 + phase * 0.2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rx = x * c - z * s;
        const rz = x * s + z * c;
        x = rx;
        z = rz;
      }

      if (meltOut > 0.001) {
        x *= 1 - meltOut * 0.45;
        y *= 1 - meltOut * 0.45;
        z *= 1 - meltOut * 0.45;
      }

      x += Math.sin(time * 1.6 + phase) * 0.014;
      y += Math.cos(time * 1.4 + phase) * 0.014;

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(radius * (0.65 + weight * 0.35));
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
        material={steelShotMat}
      >
        <sphereGeometry args={[1, 14, 14]} />
      </instancedMesh>
    </group>
  );
}
