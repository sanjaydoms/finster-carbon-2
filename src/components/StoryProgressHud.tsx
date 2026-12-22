import { useEffect, useState } from 'react';
import { MATERIAL_CHAPTERS } from '../data/finsterContent';
import { scrollState, subscribeScrollUI } from '../state/scrollStore';

const SCENES = [
  { code: '00 / TYRE', label: 'BLACK. REBORN.' },
  { code: 'TRANSFORMATION', label: 'ONE TYRE. FOUR TRANSFORMATIONS.' },
  { code: 'ACT III', label: 'EVERY END HAS A NEW BEGINNING.' },
  { code: 'ACT IV', label: 'ENGINEERED THROUGH TRANSFORMATION.' },
  { code: 'ACT V', label: 'THE NEXT LIFE STARTS HERE.' },
];

export function StoryProgressHud() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [matIdx, setMatIdx] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      setSceneIdx(scrollState.activeSceneIndex);
      setMatIdx(scrollState.activeMaterialIndex);
      const dark =
        scrollState.canvasMode === 'hero-transform' &&
        scrollState.heroProgress > 0.55;
      setIsDark(dark);
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    const unsub = subscribeScrollUI(() => {
      setSceneIdx(scrollState.activeSceneIndex);
      setMatIdx(scrollState.activeMaterialIndex);
    });
    return () => {
      cancelAnimationFrame(raf);
      unsub();
    };
  }, []);

  const current =
    sceneIdx === 1
      ? {
          code: `0${matIdx + 1} / 04`,
          label: MATERIAL_CHAPTERS[matIdx]?.name ?? 'MATERIAL TRANSFORMATION',
        }
      : SCENES[sceneIdx] ?? SCENES[0];

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-5 md:bottom-8 md:left-10 z-30 pointer-events-none hidden sm:flex items-center gap-3"
    >
      <span
        className={`inline-block w-2 h-2 rounded-full transition-colors duration-500 ${
          isDark ? 'bg-finster-violetSoft' : 'bg-finster-violet'
        }`}
      />
      <span
        className={`font-mono text-[10px] tracking-[0.22em] uppercase transition-colors duration-500 ${
          isDark ? 'text-silver-bright/85' : 'text-graphite/85'
        }`}
      >
        {current.code} — {current.label}
      </span>
    </div>
  );
}
