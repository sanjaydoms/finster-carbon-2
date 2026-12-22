import { Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';
import { TyreHeroMesh } from './TyreHeroMesh';
import { PyrolysisOilMesh } from './PyrolysisOilMesh';
import { CarbonBlackParticles } from './CarbonBlackParticles';
import { RecoveredSteelMesh } from './RecoveredSteelMesh';
import { CrumbRubberParticles } from './CrumbRubberParticles';
import { SteelShotsParticles } from './SteelShotsParticles';
import { ProcessMachineryScene } from './ProcessMachineryScene';
import { CircularEcosystemScene } from './CircularEcosystemScene';

const BG_MINERAL = new THREE.Color('#F4F3F0');
const BG_CHARCOAL = new THREE.Color('#111216');
const BG_GRAPHITE = new THREE.Color('#1C1D22');
const TEMP_COLOR = new THREE.Color();
const TARGET_CAM_VEC = new THREE.Vector3();

function SceneDirector() {
  const { camera, scene, size } = useThree();

  useFrame((_, delta) => {
    // Damp mouse values smoothly
    scrollState.smoothMouseX = THREE.MathUtils.lerp(
      scrollState.smoothMouseX,
      scrollState.mouseX,
      1 - Math.exp(-delta * 6)
    );
    scrollState.smoothMouseY = THREE.MathUtils.lerp(
      scrollState.smoothMouseY,
      scrollState.mouseY,
      1 - Math.exp(-delta * 6)
    );

    const mode = scrollState.canvasMode;
    if (mode === 'hero-transform') {
      const h = scrollState.heroProgress;
      const t = scrollState.transformProgress;

      // Camera frames the Hero Tyre cleanly at z=5.65 without overlapping corner headlines,
      // dollies in as it disintegrates, then slides left so 3D products sit squarely in the right viewport
      let targetZ = scrollState.isMobile ? 6.4 : 5.65;
      let targetX = scrollState.isMobile ? 0 : -0.12;
      let targetY = scrollState.isMobile ? 0.25 : 0;

      if (h > 0 && t < 0.001 && h < 0.72) {
        targetZ = THREE.MathUtils.lerp(targetZ, scrollState.isMobile ? 5.1 : 4.25, h);
        targetX = THREE.MathUtils.lerp(targetX, 0, h);
      } else if (h >= 0.72 || t >= 0.001) {
        targetX = scrollState.isMobile ? 0 : -1.05;
        targetZ = scrollState.isMobile ? 5.3 : 4.45;
      }

      // On phones the headline and tagline stack above the tyre (ending ~285px down), so aim the
      // camera higher to drop the tyre below them, easing back to centre as the hero scrolls away.
      // The centred tyre's top edge sits at ~24% of screen height; 4.4 = visible world height at z=6.4.
      let lift = 0;
      if (scrollState.isMobile) {
        const dropPx = Math.max(0, 300 - size.height * 0.24);
        lift = (dropPx / size.height) * 4.4 * (1 - THREE.MathUtils.smoothstep(h, 0, 0.5));
        targetY += lift;
      }

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
      camera.lookAt(camera.position.x, lift, 0);

      // Background transitions cleanly from Mineral White hero -> Deep Charcoal material studio across all 5 products
      const darkMix = THREE.MathUtils.smoothstep(h, 0.35, 0.95);
      const steelLift =
        THREE.MathUtils.smoothstep(t, 0.14, 0.25) *
        (1 - THREE.MathUtils.smoothstep(t, 0.34, 0.44)) +
        THREE.MathUtils.smoothstep(t, 0.64, 0.75) *
        (1 - THREE.MathUtils.smoothstep(t, 0.84, 0.93));

      TEMP_COLOR.copy(BG_MINERAL).lerp(BG_CHARCOAL, darkMix);
      if (steelLift > 0) {
        TEMP_COLOR.lerp(BG_GRAPHITE, Math.min(1, steelLift) * 0.65);
      }
      scene.background = TEMP_COLOR;
    } else if (mode === 'process') {
      TARGET_CAM_VEC.set(0, 0.4, scrollState.isMobile ? 6.5 : 5.2);
      camera.position.lerp(TARGET_CAM_VEC, 0.08);
      camera.lookAt(0, 0, 0);
      scene.background = BG_MINERAL;
    } else if (mode === 'ecosystem') {
      TARGET_CAM_VEC.set(0, 0, scrollState.isMobile ? 5.8 : 5.0);
      camera.position.lerp(TARGET_CAM_VEC, 0.08);
      camera.lookAt(0, 0, 0);
      scene.background = BG_MINERAL;
    } else if (mode === 'finale') {
      const pull = THREE.MathUtils.smoothstep(scrollState.finaleProgress, 0.1, 1.0);
      TARGET_CAM_VEC.set(0, 0, 4.8 + pull * 1.4);
      camera.position.lerp(TARGET_CAM_VEC, 0.07);
      camera.lookAt(0, 0, 0);
      scene.background = BG_MINERAL;
    }
  });

  return null;
}

export function PersistentCanvas() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    let rafId = 0;
    const syncOpacity = () => {
      setOpacity(scrollState.canvasOpacity);
      rafId = requestAnimationFrame(syncOpacity);
    };
    rafId = requestAnimationFrame(syncOpacity);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-mineral-white via-mineral-grey to-mineral-white"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
      style={{ opacity }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.75], fov: 38, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={['#F4F3F0']} />

        {/* Architectural Studio Lighting */}
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 7, 5]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-6, -3, 3]} intensity={0.9} color="#b9c0d0" />
        <pointLight position={[0, 3, -4]} intensity={1.4} color="#8c80e8" distance={14} />

        {/* Procedural Studio Reflection Rig (No external HDR fetch required) */}
        <Suspense fallback={null}>
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#ffffff"
                scale={[10, 4, 1]}
                position={[0, 5, -2]}
              />
              <Lightformer
                form="rect"
                intensity={1.5}
                color="#d8dce6"
                scale={[6, 8, 1]}
                position={[-6, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.2}
                color="#7c6ee6"
                scale={[3, 3, 1]}
                position={[5, -2, -3]}
              />
            </group>
          </Environment>
        </Suspense>

        <SceneDirector />

        {/* Chapter 1 & Main 5-Material Transformation */}
        <TyreHeroMesh />
        <CarbonBlackParticles />
        <RecoveredSteelMesh />
        <CrumbRubberParticles />
        <SteelShotsParticles />
        <PyrolysisOilMesh />

        {/* Chapter 7 Industrial Recovery Journey */}
        <ProcessMachineryScene />

        {/* Chapter 9 & 11 Circular Material Ecosystem */}
        <CircularEcosystemScene />
      </Canvas>
    </div>
  );
}

