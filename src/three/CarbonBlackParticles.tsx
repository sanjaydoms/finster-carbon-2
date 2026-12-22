import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

/**
 * Granular Recovered Carbon Black (rCB) formation.
 * Uses thousands of faceted instanced micro-pellets (NOT soft smoke/fog) with
 * realistic powder structure, volumetric depth, and subtle attraction/repulsion.
 */
export function CarbonBlackParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const maxCount = 3800;

  const particleData = useMemo(() => {
    const arr = new Float32Array(maxCount * 8);
    for (let i = 0; i < maxCount; i++) {
      // Target sculpted carbon aggregate shape (dense irregular spheroid + stratified core)
      const u = ((i * 0.6180339887) % 1) * 2 - 1;
      const theta = i * 2.3999632297;
      const rCore = Math.cbrt((i % 97) / 97) * 1.28;
      const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));

      const tx = rCore * sinPhi * Math.cos(theta);
      const ty = rCore * u * 0.92;
      const tz = rCore * sinPhi * Math.sin(theta);

      // Erupts directly from the pyrolysis oil core radius (r ~ 0.9..1.2)
      const rOil = 0.85 + ((i * 11) % 35) * 0.012;
      const sx = rOil * sinPhi * Math.cos(theta);
      const sy = rOil * u;
      const sz = rOil * sinPhi * Math.sin(theta);

      const base = i * 8;
      arr[base] = tx;
      arr[base + 1] = ty;
      arr[base + 2] = tz;
      arr[base + 3] = sx;
      arr[base + 4] = sy;
      arr[base + 5] = sz;
      arr[base + 6] = 0.012 + ((i * 7) % 19) * 0.0022; // varied grain sizes
      arr[base + 7] = (i % 360) * 0.01745; // phase
    }
    return arr;
  }, []);

  const carbonMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#22242a'),
        roughness: 0.72,
        metalness: 0.24,
        envMapIntensity: 1.15,
        transparent: true,
        opacity: 1,
      }),
    []
  );

  useFrame((state) => {
    const group = groupRef.current;
    const mesh = instancedRef.current;
    if (!group || !mesh) return;

    const h = scrollState.heroProgress;
    const t = scrollState.transformProgress;
    // Item 01 (t = 0.00): emerges directly from the disintegrating Hero Tyre (h: 0.65..0.95),
    // peaks across t = 0.00..0.14, then parts radially outward to reveal Recovered Steel (t = 0.14..0.24)
    const fadeIn = THREE.MathUtils.clamp(
      Math.max(THREE.MathUtils.smoothstep(h, 0.65, 0.95), t > 0.001 ? 1 : 0),
      0,
      1
    );
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.15, 0.25);
    const weight = fadeIn * fadeOut;

    group.visible = scrollState.canvasMode === 'hero-transform' && weight > 0.01;
    if (!group.visible) return;

    const count = scrollState.isMobile ? 1300 : maxCount;
    mesh.count = count;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;
    const convergeIn = THREE.MathUtils.clamp(
      Math.max(THREE.MathUtils.smoothstep(h, 0.70, 0.98), t > 0.001 ? 1 : 0),
      0,
      1
    );
    const swirlPulse = Math.sin(convergeIn * Math.PI);
    const breakOut = THREE.MathUtils.smoothstep(t, 0.13, 0.24);

    const mx = scrollState.smoothMouseX * 1.4;
    const my = scrollState.smoothMouseY * 1.4;

    carbonMat.opacity = weight;

    group.rotation.y = time * 0.12 + t * 5.2 + scrollState.smoothMouseX * 0.2;
    group.rotation.x = t * 1.1 + scrollState.smoothMouseY * 0.12;
    group.scale.setScalar(scrollState.isMobile ? 0.82 : 1.08);

    for (let i = 0; i < count; i++) {
      const b = i * 8;
      const tx = particleData[b];
      const ty = particleData[b + 1];
      const tz = particleData[b + 2];
      const sx = particleData[b + 3];
      const sy = particleData[b + 4];
      const sz = particleData[b + 5];
      const size = particleData[b + 6];
      const phase = particleData[b + 7];

      // Base lerp from oil-surface origin to dense carbon aggregate
      let x = THREE.MathUtils.lerp(sx, tx, convergeIn);
      let y = THREE.MathUtils.lerp(sy, ty, convergeIn);
      let z = THREE.MathUtils.lerp(sz, tz, convergeIn);

      // Helical vortex expansion mid-transition (Oil -> rCB)
      if (swirlPulse > 0.001) {
        const swirlAngle = swirlPulse * 2.4 + phase * 0.3;
        const cosA = Math.cos(swirlAngle);
        const sinA = Math.sin(swirlAngle);
        const rx = x * cosA - z * sinA;
        const rz = x * sinA + z * cosA;
        const expand = 1 + swirlPulse * 0.85;
        x = rx * expand;
        z = rz * expand;
      }

      // Radial parting outward from center to unveil internal Steel lattice (rCB -> Steel)
      if (breakOut > 0.001) {
        const radialPush = 1 + breakOut * 2.2;
        x *= radialPush;
        y *= 1 + breakOut * 1.1;
        z *= radialPush;
      }

      // Micro attraction/repulsion turbulence around cursor
      const dx = x - mx;
      const dy = y - my;
      const dSq = dx * dx + dy * dy + 0.25;
      if (dSq < 1.8) {
        const push = (1.8 - dSq) * 0.14;
        x += dx * push;
        y += dy * push;
      }

      // Subtle crystalline vibration
      x += Math.sin(time * 1.4 + phase) * 0.022 * (1.2 - convergeIn * 0.6);
      y += Math.cos(time * 1.1 + phase * 1.3) * 0.022 * (1.2 - convergeIn * 0.6);

      dummy.position.set(x, y, z);
      dummy.rotation.set(phase + time * 0.25, phase * 1.4, phase * 0.7);
      const s = size * (0.55 + weight * 0.55) * (1 - breakOut * 0.45);
      dummy.scale.set(s, s * 0.82, s * 1.18);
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
        material={carbonMat}
      >
        <octahedronGeometry args={[1, 0]} />
      </instancedMesh>
    </group>
  );
}
