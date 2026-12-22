import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralTextures } from './proceduralTextures';
import { scrollState } from '../state/scrollStore';

const SEGMENT_COUNT = 32;

/**
 * Generates one radial arc segment of a realistic heavy-duty radial tyre profile
 * (flat wide tread crown, shoulder bevel, curved sidewall, inner bead rim).
 */
function createTyreSegmentGeometry(arcAngle: number): THREE.BufferGeometry {
  // Profile points in (radius, widthZ) around the wheel axis (Z is axle)
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.92, -0.50), // inner bead left
    new THREE.Vector2(1.06, -0.58), // lower sidewall
    new THREE.Vector2(1.36, -0.62), // mid sidewall bulge
    new THREE.Vector2(1.62, -0.54), // shoulder curve
    new THREE.Vector2(1.72, -0.42), // tread edge left
    new THREE.Vector2(1.74, -0.18), // tread crown
    new THREE.Vector2(1.74, 0.18),  // tread crown
    new THREE.Vector2(1.72, 0.42),  // tread edge right
    new THREE.Vector2(1.62, 0.54),  // shoulder curve
    new THREE.Vector2(1.36, 0.62),  // mid sidewall bulge
    new THREE.Vector2(1.06, 0.58),  // lower sidewall
    new THREE.Vector2(0.92, 0.50),  // inner bead right
    new THREE.Vector2(0.90, 0.44),  // inner carcass lip
    new THREE.Vector2(1.48, 0.44),  // inner cavity
    new THREE.Vector2(1.48, -0.44), // inner cavity
    new THREE.Vector2(0.90, -0.44), // inner carcass lip
    new THREE.Vector2(0.92, -0.50),
  ];

  // LatheGeometry revolves around Y axis; slight overlap (1.008) keeps tyre seamless at rest before scroll separation
  const geom = new THREE.LatheGeometry(
    profile,
    8,
    -arcAngle * 0.504,
    arcAngle * 1.008
  );
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

export function TyreHeroMesh() {
  const rootRef = useRef<THREE.Group>(null);
  const segmentsRef = useRef<(THREE.Mesh | null)[]>([]);
  const beltGroupRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => getProceduralTextures(), []);

  const segmentGeometry = useMemo(() => {
    const arc = (Math.PI * 2) / SEGMENT_COUNT;
    return createTyreSegmentGeometry(arc);
  }, []);

  const segmentMetadata = useMemo(() => {
    return Array.from({ length: SEGMENT_COUNT }, (_, i) => {
      const angle = (i / SEGMENT_COUNT) * Math.PI * 2;
      const seed = Math.sin(i * 17.31) * 0.5 + 0.5;
      return {
        angle,
        dirX: Math.cos(angle),
        dirY: Math.sin(angle),
        zDrift: (seed - 0.5) * 1.8,
        rotBias: (seed - 0.5) * 1.6,
        delay: (i % 4) * 0.06,
      };
    });
  }, []);

  const rubberMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#18191c'),
        roughness: 0.74,
        metalness: 0.06,
        bumpMap: textures.tyreBumpMap,
        bumpScale: 0.042,
        roughnessMap: textures.tyreRoughnessMap,
        envMapIntensity: 1.1,
      }),
    [textures]
  );

  const steelBeltMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#b8bcc4'),
        metalness: 0.94,
        roughness: 0.24,
        bumpMap: textures.steelBumpMap,
        bumpScale: 0.012,
        transparent: true,
        opacity: 0,
      }),
    [textures]
  );

  const treadLugMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#121316'),
        roughness: 0.68,
        metalness: 0.08,
        bumpMap: textures.rubberGranuleBumpMap,
        bumpScale: 0.025,
        transparent: true,
        opacity: 1,
      }),
    [textures]
  );

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group) return;

    const h = scrollState.heroProgress;
    const t = scrollState.transformProgress;

    // Fade out tyre & steel rings cleanly by end of Hero so Oil owns Chapter I (t = 0)
    const visibilityWeight =
      (1 - THREE.MathUtils.smoothstep(h, 0.66, 0.98)) *
      (1 - THREE.MathUtils.smoothstep(t, 0.0, 0.03));
    group.visible = scrollState.canvasMode === 'hero-transform' && visibilityWeight > 0.01;
    if (!group.visible) return;

    const elapsed = state.clock.elapsedTime;
    const spinSpeed = scrollState.reducedMotion ? 0.05 : 0.16 + h * 1.45;
    group.rotation.z -= delta * spinSpeed;

    // Editorial 3/4 tilt + desktop mouse parallax
    const targetRotX = 0.34 + scrollState.smoothMouseY * 0.16 - h * 0.28;
    const targetRotY = -0.48 + scrollState.smoothMouseX * 0.22 + h * 0.36;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.08);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.08);

    // Balanced hero scale so the tyre dominates the center without colliding with top-left/top-right editorial text
    const scaleBase = scrollState.isMobile ? 0.60 : 0.78;
    const s = scaleBase * (1 + h * 0.16) * THREE.MathUtils.smoothstep(visibilityWeight, 0, 0.35);
    group.scale.setScalar(s);
    group.position.y = THREE.MathUtils.lerp(group.position.y, scrollState.isMobile ? 0.04 : -0.10 * (1 - h), 0.08);

    // Phase 1 (0.18..0.62): tread blocks separate radially revealing inner steel belts
    // Phase 2 (0.62..0.98): rubber segments implode/melt inward into the forming pyrolysis oil core
    const openCurve = THREE.MathUtils.smoothstep(h, 0.18, 0.62);
    const meltCurve = THREE.MathUtils.smoothstep(h, 0.60, 0.96);

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const mesh = segmentsRef.current[i];
      if (!mesh) continue;
      const meta = segmentMetadata[i];
      const localOpen = THREE.MathUtils.clamp((openCurve - meta.delay) / (1 - meta.delay), 0, 1);
      const radialOffset = localOpen * 1.15 * (1 - meltCurve * 1.35);

      mesh.position.set(
        meta.dirX * radialOffset,
        meta.dirY * radialOffset,
        meta.zDrift * localOpen * (1 - meltCurve) + Math.sin(elapsed * 1.5 + i) * 0.02 * localOpen
      );
      mesh.rotation.set(
        localOpen * meta.rotBias + meltCurve * 0.9,
        localOpen * meta.rotBias * 0.8,
        meta.angle + meltCurve * 0.45
      );
      const segScale = (1 - localOpen * 0.25) * (1 - meltCurve * 0.72);
      mesh.scale.setScalar(Math.max(0.05, segScale));
    }

    rubberMat.opacity = visibilityWeight;
    rubberMat.transparent = visibilityWeight < 0.99;
    treadLugMat.opacity = visibilityWeight;

    // Reveal inner steel bead and carbon belt cords during separation
    if (beltGroupRef.current) {
      const beltAlpha = THREE.MathUtils.smoothstep(h, 0.28, 0.75) * visibilityWeight;
      steelBeltMat.opacity = beltAlpha;
      beltGroupRef.current.rotation.z = elapsed * 0.3;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* Articulated Tyre Segments */}
      {segmentMetadata.map((meta, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            segmentsRef.current[idx] = el;
          }}
          geometry={segmentGeometry}
          material={rubberMat}
          rotation={[0, 0, meta.angle]}
          castShadow
          receiveShadow
        >
          {/* Sculpted raised outer tread lug per segment */}
          <mesh position={[1.735, 0, 0]} material={treadLugMat}>
            <boxGeometry args={[0.045, 0.22, 0.72]} />
          </mesh>
        </mesh>
      ))}

      {/* Internal Steel Bead Wires & Radial Belt Structure revealed on scroll */}
      <group ref={beltGroupRef}>
        <mesh material={steelBeltMat} position={[0, 0, 0.44]}>
          <torusGeometry args={[0.96, 0.024, 16, 72]} />
        </mesh>
        <mesh material={steelBeltMat} position={[0, 0, -0.44]}>
          <torusGeometry args={[0.96, 0.024, 16, 72]} />
        </mesh>
        <mesh material={steelBeltMat} position={[0, 0, 0.16]}>
          <torusGeometry args={[1.48, 0.014, 12, 80]} />
        </mesh>
        <mesh material={steelBeltMat} position={[0, 0, -0.16]}>
          <torusGeometry args={[1.48, 0.014, 12, 80]} />
        </mesh>
      </group>
    </group>
  );
}
