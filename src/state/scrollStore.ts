export type MaterialId = 'rcb' | 'steel' | 'crumb' | 'steel-shots' | 'oil';

export type SceneChapter =
  | 'hero'
  | 'transform'
  | 'beginning'
  | 'process'
  | 'about'
  | 'ecosystem'
  | 'applications'
  | 'finale';

export interface ScrollRuntimeState {
  /** Global 0..1 page scroll progress */
  globalProgress: number;
  /** Hero scroll progress 0..1 (0 = resting hero, 1 = fully disintegrated into transformation) */
  heroProgress: number;
  /** Pinned transformation progress 0..1 across the 4 materials */
  transformProgress: number;
  /** Process section scroll progress 0..1 across 5 stages */
  processProgress: number;
  /** Ecosystem section visibility/progress 0..1 */
  ecosystemProgress: number;
  /** Finale section visibility/progress 0..1 */
  finaleProgress: number;
  /** Active material index 0..3 */
  activeMaterialIndex: number;
  /** Active process stage 0..4 */
  activeProcessStage: number;
  /** Active story act 0..7 */
  activeSceneIndex: number;
  /** Normalized mouse coordinates -1..1 */
  mouseX: number;
  mouseY: number;
  /** Smoothly damped mouse coordinates */
  smoothMouseX: number;
  smoothMouseY: number;
  /** Active ecosystem material highlight (-1 = all) */
  ecosystemFocusIndex: number;
  /** Current dominant canvas mode */
  canvasMode: 'hero-transform' | 'process' | 'ecosystem' | 'finale' | 'hidden';
  /** Canvas opacity 0..1 for smooth fade behind light editorial sections */
  canvasOpacity: number;
  /** Whether viewport is mobile */
  isMobile: boolean;
  /** User prefers-reduced-motion */
  reducedMotion: boolean;
}

export const scrollState: ScrollRuntimeState = {
  globalProgress: 0,
  heroProgress: 0,
  transformProgress: 0,
  processProgress: 0,
  ecosystemProgress: 0,
  finaleProgress: 0,
  activeMaterialIndex: 0,
  activeProcessStage: 0,
  activeSceneIndex: 0,
  mouseX: 0,
  mouseY: 0,
  smoothMouseX: 0,
  smoothMouseY: 0,
  ecosystemFocusIndex: -1,
  canvasMode: 'hero-transform',
  canvasOpacity: 1,
  isMobile: false,
  reducedMotion: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeScrollUI(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

let lastNotifiedMaterial = -1;
let lastNotifiedStage = -1;
let lastNotifiedFocus = -2;
let lastNotifiedMode = '';

export function notifyScrollUIIfChanged(): void {
  if (
    lastNotifiedMaterial !== scrollState.activeMaterialIndex ||
    lastNotifiedStage !== scrollState.activeProcessStage ||
    lastNotifiedFocus !== scrollState.ecosystemFocusIndex ||
    lastNotifiedMode !== scrollState.canvasMode
  ) {
    lastNotifiedMaterial = scrollState.activeMaterialIndex;
    lastNotifiedStage = scrollState.activeProcessStage;
    lastNotifiedFocus = scrollState.ecosystemFocusIndex;
    lastNotifiedMode = scrollState.canvasMode;
    listeners.forEach((fn) => fn());
  }
}

