import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

/**
 * Circular Material Ecosystem & Finale Composition (Chapters 9 & 11).
 * Connects all four recovered material streams — Tire Pyrolysis Oil,
 * Recovered Carbon Black, Recovered Steel, and Crumb Rubber — through
 * brushed metallic orbital rings and continuous closed-loop particle streams.
 */
export function CircularEcosystemScene() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const nodesRef = useRef<(THREE.Group | null)[]>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetScaleVec = useMemo(() => new THREE.Vector3(), []);
  const textures = useMemo(() => getProceduralTextures(), []);

  const streamCount = 360;
  const streamMeta = useMemo(() => {
    return Array.from({ length: streamCount }, (_, i) => ({
      angle: (i / streamCount) * Math.PI * 2,
      radiusOffset: ((i % 9) - 4) * 0.025,
      yOffset: ((i * 7) % 11 - 5) * 0.018,
      speed: 0.25 + (i % 4) * 0.06,
      size: 0.014 + (i % 5) * 0.004,
    }));
  }, []);

  const metallicRingMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#b8bcc4'),
        metalness: 0.94,
        roughness: 0.2,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.01,
        envMapIntensity: 1.4,
      }),
    [textures]
  );

  const violetRingMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#6B5CE7'),
        metalness: 0.65,
        roughness: 0.28,
        emissive: new THREE.Color('#6B5CE7'),
        emissiveIntensity: 0.25,
      }),
    []
  );

  const nodePositions: [number, number, number][] = [
    [0, 1.55, 0],     // 01 TPO (Top)
    [1.55, 0, 0],     // 02 rCB (Right)
    [0, -1.55, 0],    // 03 Steel (Bottom)
    [-1.55, 0, 0],    // 04 Crumb Rubber (Left)
  ];

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const isEco = scrollState.canvasMode === 'ecosystem';
    const isFinale = scrollState.canvasMode === 'finale';
    group.visible = isEco || isFinale;
    if (!group.visible) return;

    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime;

    // Position on desktop vs mobile; pull back gracefully in Finale
    if (isFinale) {
      const pullAway = THREE.MathUtils.smoothstep(scrollState.finaleProgress, 0.2, 1.0);
      group.position.x = THREE.MathUtils.lerp(group.position.x, 0, 0.08);
      group.position.y = THREE.MathUtils.lerp(group.position.y, 0.15, 0.08);
      group.scale.setScalar((scrollState.isMobile ? 0.68 : 0.92) * (1 - pullAway * 0.22));
    } else {
      const targetX = scrollState.isMobile ? 0 : 1.35;
      const targetY = scrollState.isMobile ? 0.45 : 0;
      group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 0.08);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 0.08);
      group.scale.setScalar(scrollState.isMobile ? 0.68 : 0.95);
    }

    group.rotation.y = Math.sin(time * 0.25) * 0.18 + scrollState.smoothMouseX * 0.22;
    group.rotation.x = 0.12 + scrollState.smoothMouseY * 0.14;

    if (ring1Ref.current) ring1Ref.current.rotation.z = time * 0.14;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -time * 0.1;

    // Highlight focused material node if hovered/selected in Chapter 9
    const focusIdx = scrollState.ecosystemFocusIndex;
    nodesRef.current.forEach((node, idx) => {
      if (!node) return;
      const isFocused = focusIdx === -1 || focusIdx === idx;
      const targetScale = isFocused ? (focusIdx === idx ? 1.28 : 1.0) : 0.78;
      targetScaleVec.setScalar(targetScale);
      node.scale.lerp(targetScaleVec, 0.12);
      node.rotation.y = time * 0.5 + idx;
      node.rotation.x = time * 0.3;
    });

    // Continuous orbital particle stream
    if (particlesRef.current) {
      const count = scrollState.isMobile ? 160 : streamCount;
      particlesRef.current.count = count;
      for (let i = 0; i < count; i++) {
        const m = streamMeta[i];
        const a = m.angle + time * m.speed;
        const r = 1.55 + m.radiusOffset;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, m.yOffset);
        dummy.rotation.set(a, time, 0);
        dummy.scale.setScalar(m.size);
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Primary Brushed Metallic Circular Rings */}
      <mesh ref={ring1Ref} material={metallicRingMat}>
        <torusGeometry args={[1.55, 0.022, 16, 120]} />
      </mesh>
      <mesh ref={ring2Ref} material={metallicRingMat} rotation={[0.18, 0.18, 0]}>
        <torusGeometry args={[1.22, 0.014, 14, 100]} />
      </mesh>
      <mesh material={violetRingMat} rotation={[-0.12, 0.1, 0]}>
        <torusGeometry args={[1.72, 0.008, 12, 120]} />
      </mesh>

      {/* Central Reborn Tyre / Closed-Loop Core */}
      <mesh material={metallicRingMat} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[0.42, 0.11, 20, 48]} />
      </mesh>

      {/* Four Material Stream Nodes */}
      {/* 01: Tire Pyrolysis Oil (Glossy Golden-Yellow Oil Sphere) */}
      <group
        position={nodePositions[0]}
        ref={(el) => {
          nodesRef.current[0] = el;
        }}
      >
        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshPhysicalMaterial
            color="#d9a116"
            roughness={0.06}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
      </group>

      {/* 02: Recovered Carbon Black (Matte Granular Faceted Polyhedron) */}
      <group
        position={nodePositions[1]}
        ref={(el) => {
          nodesRef.current[1] = el;
        }}
      >
        <mesh>
          <icosahedronGeometry args={[0.22, 1]} />
          <meshStandardMaterial color="#18191c" roughness={0.9} metalness={0.08} flatShading />
        </mesh>
      </group>

      {/* 03: Recovered Steel (Brushed Metallic Torus Knot) */}
      <group
        position={nodePositions[2]}
        ref={(el) => {
          nodesRef.current[2] = el;
        }}
      >
        <mesh material={metallicRingMat}>
          <torusKnotGeometry args={[0.16, 0.036, 64, 12]} />
        </mesh>
      </group>

      {/* 04: Crumb Rubber (Clustered Vulcanized Dodecahedron) */}
      <group
        position={nodePositions[3]}
        ref={(el) => {
          nodesRef.current[3] = el;
        }}
      >
        <mesh>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#26282d"
            roughness={0.84}
            bumpMap={textures.rubberGranuleBumpMap}
            bumpScale={0.03}
          />
        </mesh>
      </group>

      {/* Orbital Particle Stream */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, streamCount]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#2a2b2e" roughness={0.5} metalness={0.6} />
      </instancedMesh>
    </group>
  );
}
