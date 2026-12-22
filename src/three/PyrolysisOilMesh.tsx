import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

/**
 * Pouring Tire Pyrolysis Oil Simulation:
 * A continuous viscous golden-yellow oil stream pouring from above in a gravity arc
 * into a live-rippling liquid meniscus pool with splash crown and falling droplets.
 */
export function PyrolysisOilMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const streamMeshRef = useRef<THREE.Mesh>(null);
  const poolMeshRef = useRef<THREE.Mesh>(null);
  const crownMeshRef = useRef<THREE.Mesh>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // 1. Deformable Pouring Stream (curved vertical tube from y=+1.75 down to y=-0.80)
  const radialSegs = 28;
  const heightSegs = 64;

  const { streamGeometry, streamSpine, streamBaseRadii } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, 1.85, -0.18), // Pour origin upper-right
      new THREE.Vector3(0.24, 1.32, -0.08),
      new THREE.Vector3(0.08, 0.65, 0.0),
      new THREE.Vector3(0.01, -0.05, 0.02),
      new THREE.Vector3(0.0, -0.82, 0.0), // Impact center into pool
    ]);

    const geom = new THREE.TubeGeometry(curve, heightSegs, 1.0, radialSegs, false);
    const spine: THREE.Vector3[] = [];
    const radii: number[] = [];

    for (let j = 0; j <= heightSegs; j++) {
      const u = j / heightSegs;
      const pt = curve.getPointAt(u);
      spine.push(pt);
      // Natural viscous pouring profile: wider at top source, thinning under gravity acceleration, flaring at pool impact
      const flareTop = Math.exp(-u * 5.0) * 0.14;
      const flareBottom = Math.pow(Math.max(0, (u - 0.82) / 0.18), 2) * 0.24;
      const midNeck = 0.145 - Math.sin(u * Math.PI) * 0.032;
      radii.push(midNeck + flareTop + flareBottom);
    }

    return {
      streamGeometry: geom,
      streamSpine: spine,
      streamBaseRadii: radii,
    };
  }, []);

  // 2. Deformable Spreading Oil Pool (rounded viscous meniscus disk at bottom)
  const { poolGeometry, poolBasePos, poolBaseNorm } = useMemo(() => {
    // High-res sphere flattened into a smooth thick viscous liquid puddle/meniscus
    const geom = new THREE.SphereGeometry(1.38, 64, 40);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i + 1] *= 0.19; // Viscous surface tension puddle height
    }
    geom.computeVertexNormals();
    return {
      poolGeometry: geom,
      poolBasePos: new Float32Array(arr),
      poolBaseNorm: new Float32Array((geom.attributes.normal as THREE.BufferAttribute).array),
    };
  }, []);

  // 3. Physically based refractive golden-yellow oil material
  const oilMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#eab308'),
        emissive: new THREE.Color('#422006'),
        emissiveIntensity: 0.28,
        roughness: 0.03,
        metalness: 0.04,
        ior: 1.48,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        transmission: 0.44,
        thickness: 2.1,
        attenuationColor: new THREE.Color('#854d0e'),
        attenuationDistance: 1.15,
        envMapIntensity: 2.4,
        transparent: true,
        opacity: 1,
      }),
    []
  );

  // 4. Falling / splashing oil droplets synchronized with the pour
  const dropletCount = 64;
  const dropletSeeds = useMemo(() => {
    return Array.from({ length: dropletCount }, (_, i) => ({
      phase: (i / dropletCount) * 1.0,
      angle: i * 2.39996,
      radialSpread: 0.08 + ((i * 7) % 19) * 0.045,
      speed: 0.55 + (i % 5) * 0.14,
      scale: 0.018 + (i % 5) * 0.009,
    }));
  }, []);

  useFrame((state) => {
    const group = groupRef.current;
    const streamMesh = streamMeshRef.current;
    const poolMesh = poolMeshRef.current;
    if (!group || !streamMesh || !poolMesh) return;

    const t = scrollState.transformProgress;
    // Item 05 (LAST, t = 1.00): Coalesces after Steel Shots across t = 0.85..0.96
    const fadeIn = THREE.MathUtils.smoothstep(t, 0.85, 0.96);
    const weight = fadeIn;

    group.visible = scrollState.canvasMode === 'hero-transform' && weight > 0.01;
    if (!group.visible) return;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;
    oilMaterial.opacity = weight;

    const baseScale = (scrollState.isMobile ? 0.78 : 1.02) * (0.72 + fadeIn * 0.28);
    group.scale.setScalar(baseScale);
    group.rotation.y = -0.25 + Math.sin(time * 0.28) * 0.14 + scrollState.smoothMouseX * 0.25;
    group.rotation.x = 0.18 + scrollState.smoothMouseY * 0.12;

    // Animate downward flowing ripples along the pouring oil stream
    const streamPos = streamGeometry.attributes.position as THREE.BufferAttribute;
    const sArr = streamPos.array as Float32Array;
    const ringStride = radialSegs + 1;

    for (let j = 0; j <= heightSegs; j++) {
      const u = j / heightSegs;
      const spinePt = streamSpine[j];
      const baseR = streamBaseRadii[j];

      // Downward-traveling viscous flow pulse & gentle helical sway
      const flowPulse = Math.sin(u * 14.0 - time * 6.2) * 0.022 + Math.sin(u * 26.0 - time * 9.5) * 0.008;
      const swayX = Math.sin(u * 6.0 - time * 3.0) * 0.025 * Math.sin(u * Math.PI);
      const swayZ = Math.cos(u * 5.0 - time * 2.6) * 0.02 * Math.sin(u * Math.PI);
      const radius = Math.max(0.04, (baseR + flowPulse) * (0.55 + fadeIn * 0.45));

      for (let k = 0; k <= radialSegs; k++) {
        const idx = (j * ringStride + k) * 3;
        const ang = (k / radialSegs) * Math.PI * 2;
        const twist = ang + u * 2.4 - time * 1.4;
        const lobe = 1.0 + Math.sin(twist * 2.0) * 0.08;

        sArr[idx] = spinePt.x + swayX + Math.cos(ang) * radius * lobe;
        sArr[idx + 1] = spinePt.y;
        sArr[idx + 2] = spinePt.z + swayZ + Math.sin(ang) * radius * lobe;
      }
    }
    streamPos.needsUpdate = true;
    streamGeometry.computeVertexNormals();

    // Animate concentric spreading impact ripples on the lower oil pool
    const poolPos = poolGeometry.attributes.position as THREE.BufferAttribute;
    const pArr = poolPos.array as Float32Array;

    for (let i = 0; i < pArr.length; i += 3) {
      const bx = poolBasePos[i];
      const by = poolBasePos[i + 1];
      const bz = poolBasePos[i + 2];
      const ny = poolBaseNorm[i + 1];

      const dist = Math.sqrt(bx * bx + bz * bz);
      // Concentric outward ripples originating from pour impact center
      const ripple =
        Math.sin(dist * 10.5 - time * 5.2) *
        Math.exp(-dist * 1.15) *
        0.048 *
        Math.max(0, ny);
      const swell = Math.sin(bx * 2.4 + time * 1.1) * Math.cos(bz * 2.4 - time * 0.9) * 0.018;

      pArr[i] = bx;
      pArr[i + 1] = by + ripple + swell;
      pArr[i + 2] = bz;
    }
    poolPos.needsUpdate = true;
    poolGeometry.computeVertexNormals();

    // Subtle breathing on splash crown collar
    if (crownMeshRef.current) {
      const pulse = 1 + Math.sin(time * 5.2) * 0.08;
      crownMeshRef.current.scale.set(pulse, 0.85 + Math.cos(time * 5.2) * 0.15, pulse);
    }

    // Falling & splashing oil droplets
    if (dropletsRef.current) {
      for (let i = 0; i < dropletCount; i++) {
        const d = dropletSeeds[i];
        const cycle = (d.phase + time * d.speed) % 1;

        if (i % 3 === 0) {
          // Falling elongated tear-droplets alongside the main pour
          const y = THREE.MathUtils.lerp(1.55, -0.82, cycle);
          const x = THREE.MathUtils.lerp(0.36, 0.0, cycle) + Math.cos(d.angle) * 0.22;
          const z = Math.sin(d.angle) * 0.22;
          dummy.position.set(x, y, z);
          dummy.scale.set(d.scale, d.scale * 1.85, d.scale);
        } else {
          // Splash beads radiating outward above the oil pool surface
          const r = 0.24 + cycle * (0.55 + d.radialSpread);
          const arcY = -0.78 + Math.sin(cycle * Math.PI) * 0.24;
          const ang = d.angle + time * 0.25;
          dummy.position.set(Math.cos(ang) * r, arcY, Math.sin(ang) * r);
          const s = d.scale * Math.sin(cycle * Math.PI);
          dummy.scale.setScalar(Math.max(0.001, s));
        }

        dummy.rotation.set(0, d.angle, 0);
        dummy.updateMatrix();
        dropletsRef.current.setMatrixAt(i, dummy.matrix);
      }
      dropletsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Warm internal & rim amber lighting for realistic golden oil translucency */}
      <pointLight position={[0.4, 0.8, 1.5]} intensity={2.6} color="#fde047" distance={6} />
      <pointLight position={[-1.0, -0.5, 1.0]} intensity={1.6} color="#f59e0b" distance={5} />

      {/* Continuous Viscous Pouring Oil Stream */}
      <mesh ref={streamMeshRef} geometry={streamGeometry} material={oilMaterial} />

      {/* Impact Splash Collar at Meniscus Contact */}
      <mesh
        ref={crownMeshRef}
        position={[0, -0.76, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={oilMaterial}
      >
        <torusGeometry args={[0.26, 0.055, 16, 40]} />
      </mesh>

      {/* Lower Rippling Liquid Oil Pool */}
      <mesh
        ref={poolMeshRef}
        position={[0, -0.88, 0]}
        geometry={poolGeometry}
        material={oilMaterial}
      />

      {/* Falling & Splashing Glossy Oil Droplets */}
      <instancedMesh
        ref={dropletsRef}
        args={[undefined, undefined, dropletCount]}
        material={oilMaterial}
      >
        <sphereGeometry args={[1, 14, 14]} />
      </instancedMesh>
    </group>
  );
}
