import { lazy, Suspense, useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navigation } from './components/Navigation';

const PersistentCanvas = lazy(() =>
  import('./three/PersistentCanvas').then((m) => ({ default: m.PersistentCanvas }))
);
import { HeroChapter } from './components/HeroChapter';
import { TransformationChapter } from './components/TransformationChapter';
import { BeginningChapter } from './components/BeginningChapter';
import { ProcessChapter } from './components/ProcessChapter';
import { FinaleFooterChapter } from './components/FinaleFooterChapter';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { scrollState, notifyScrollUIIfChanged } from './state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryMaterial, setEnquiryMaterial] = useState<string>('Recovered Carbon Black');

  const openEnquiry = useCallback((material?: string) => {
    if (material) setEnquiryMaterial(material);
    setEnquiryOpen(true);
  }, []);

  const scrollToTarget = useCallback((targetId: string) => {
    const el = document.querySelector(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: scrollState.reducedMotion ? 'auto' : 'smooth' });
    }
  }, []);

  const handleSelectMaterialStep = useCallback((index: number) => {
    const section = document.getElementById('transformation');
    if (!section) return;

    if (scrollState.isMobile) {
      const mobileCard = section.querySelector(`[data-mobile-material="${index}"]`);
      if (mobileCard) {
        mobileCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      scrollState.activeMaterialIndex = index;
      scrollState.transformProgress = Math.min(0.95, 0.14 + index * 0.25);
      notifyScrollUIIfChanged();
      return;
    }

    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetFractions = [0.0, 0.25, 0.5, 0.75, 1.0];
    const targetY = sectionTop + scrollable * (targetFractions[index] ?? 0.0);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const updateViewportFlags = () => {
      scrollState.isMobile = window.innerWidth < 768;
      scrollState.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };
    updateViewportFlags();
    window.addEventListener('resize', updateViewportFlags);

    const handleMouseMove = (e: MouseEvent) => {
      scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Initialize Lenis smooth scrolling on desktop when reduced-motion is not active
    let lenis: Lenis | null = null;
    let rafTick: ((time: number) => void) | null = null;

    if (!scrollState.reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      rafTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // 1. Global page progress
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          scrollState.globalProgress = self.progress;
        },
      });

      // 2. Hero Tyre Disintegration
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollState.heroProgress = self.progress;
          if (self.isActive) {
            scrollState.transformProgress = 0;
            scrollState.activeSceneIndex = 0;
            scrollState.canvasMode = 'hero-transform';
            scrollState.canvasOpacity = 1;
            notifyScrollUIIfChanged();
          }
        },
      });

      // 3. Main 4-Material Transformation Stage + Continuous One-by-One Product Scroll Animations
      ScrollTrigger.create({
        trigger: '#transformation',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          scrollState.transformProgress = p;
          if (self.isActive) {
            scrollState.heroProgress = 1;
            scrollState.activeSceneIndex = 1;
            scrollState.canvasMode = 'hero-transform';
            scrollState.canvasOpacity = 1;

            let matIdx = 0;
            if (p >= 0.875) matIdx = 4;
            else if (p >= 0.625) matIdx = 3;
            else if (p >= 0.375) matIdx = 2;
            else if (p >= 0.125) matIdx = 1;
            scrollState.activeMaterialIndex = matIdx;
            notifyScrollUIIfChanged();
          }
        },
        onEnterBack: () => {
          scrollState.activeSceneIndex = 1;
          scrollState.canvasMode = 'hero-transform';
          scrollState.canvasOpacity = 1;
          notifyScrollUIIfChanged();
        },
      });

      // Continuous one-by-one scroll glide for each product chapter (desktop)
      if (!scrollState.reducedMotion) {
        const productChapters = document.querySelectorAll<HTMLElement>('[data-product-chapter]');
        productChapters.forEach((chapterEl) => {
          const inner = chapterEl.querySelector<HTMLElement>('.product-chapter-inner');
          if (!inner) return;
          gsap.fromTo(
            inner,
            { y: 72, opacity: 0.12, scale: 0.97 },
            {
              y: -48,
              opacity: 1,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: chapterEl,
                start: 'top 85%',
                end: 'bottom 15%',
                scrub: 0.65,
                onUpdate: (self) => {
                  // Smooth bell-curve focus peak when centered in viewport
                  const dist = Math.abs(self.progress - 0.5) * 2; // 0 at center, 1 at edges
                  const focusOpacity = Math.max(0.16, 1 - Math.pow(dist, 1.8) * 0.84);
                  inner.style.opacity = focusOpacity.toFixed(3);
                },
              },
            }
          );
        });
      }

      // Mobile card intersection sync inside #transformation
      const mobileCards = document.querySelectorAll('[data-mobile-material]');
      mobileCards.forEach((card) => {
        const idx = Number(card.getAttribute('data-mobile-material'));
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            if (scrollState.isMobile) {
              scrollState.activeMaterialIndex = idx;
              scrollState.transformProgress = 0.14 + idx * 0.25;
              notifyScrollUIIfChanged();
            }
          },
          onEnterBack: () => {
            if (scrollState.isMobile) {
              scrollState.activeMaterialIndex = idx;
              scrollState.transformProgress = 0.14 + idx * 0.25;
              notifyScrollUIIfChanged();
            }
          },
        });
      });

      // 4. Beginning chapter transitions cleanly after Crumb Rubber completes
      ScrollTrigger.create({
        trigger: '#beginning',
        start: 'top bottom',
        end: 'top 35%',
        scrub: true,
        onUpdate: (self) => {
          if (self.isActive) {
            scrollState.canvasMode = 'hero-transform';
            scrollState.canvasOpacity = Math.max(0, 1 - self.progress);
          }
        },
        onLeave: () => {
          scrollState.activeSceneIndex = 2;
          scrollState.canvasMode = 'hidden';
          scrollState.canvasOpacity = 0;
          notifyScrollUIIfChanged();
        },
        onEnterBack: () => {
          scrollState.activeSceneIndex = 2;
          scrollState.canvasMode = 'hero-transform';
          notifyScrollUIIfChanged();
        },
      });

      // 5. Process 5-stage Industrial Recovery (clean mineral-white backdrop, no 3D clutter behind text)
      ScrollTrigger.create({
        trigger: '#process',
        start: 'top 65%',
        end: 'bottom 35%',
        scrub: true,
        onEnter: () => {
          scrollState.activeSceneIndex = 3;
          scrollState.canvasMode = 'hidden';
          scrollState.canvasOpacity = 0;
          notifyScrollUIIfChanged();
        },
        onEnterBack: () => {
          scrollState.activeSceneIndex = 3;
          scrollState.canvasMode = 'hidden';
          scrollState.canvasOpacity = 0;
          notifyScrollUIIfChanged();
        },
        onUpdate: (self) => {
          scrollState.processProgress = self.progress;
          const stage = Math.min(4, Math.floor(self.progress * 5));
          scrollState.activeProcessStage = stage;
          notifyScrollUIIfChanged();
        },
      });

      // 6. Finale Chapter brings back Circular Ring pulling away
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top 70%',
        end: 'bottom bottom',
        scrub: true,
        onEnter: () => {
          scrollState.activeSceneIndex = 4;
          scrollState.canvasMode = 'finale';
          scrollState.canvasOpacity = 1;
          notifyScrollUIIfChanged();
        },
        onEnterBack: () => {
          scrollState.activeSceneIndex = 4;
          scrollState.canvasMode = 'finale';
          scrollState.canvasOpacity = 1;
          notifyScrollUIIfChanged();
        },
        onLeaveBack: () => {
          scrollState.canvasMode = 'hidden';
          scrollState.canvasOpacity = 0;
          notifyScrollUIIfChanged();
        },
        onUpdate: (self) => {
          scrollState.finaleProgress = self.progress;
        },
      });

      // Smooth editorial storytelling reveals across chapters
      if (!scrollState.reducedMotion) {
        gsap.utils.toArray<HTMLElement>('.story-reveal').forEach((el) => {
          gsap.from(el, {
            y: 36,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          });
        });
      }
    });

    return () => {
      ctx.revert();
      window.removeEventListener('resize', updateViewportFlags);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafTick) gsap.ticker.remove(rafTick);
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full selection:bg-finster-violet/20">
      {/* Persistent WebGL 3D Canvas */}
      <Suspense fallback={null}>
        <PersistentCanvas />
      </Suspense>

      {/* Sticky Editorial Navigation */}
      <Navigation onNavigate={scrollToTarget} onOpenEnquiry={openEnquiry} />

      {/* Continuous Single-Page Storytelling Flow */}
      <main className="relative z-10">
        <HeroChapter onBeginJourney={() => scrollToTarget('#transformation')} />

        <TransformationChapter
          onSelectMaterialStep={handleSelectMaterialStep}
          onRequestTDS={(matName) => openEnquiry(matName)}
        />

        <BeginningChapter />

        <ProcessChapter />

        <FinaleFooterChapter
          onOpenEnquiry={() => openEnquiry('ALL FIVE MATERIALS')}
          onNavigate={scrollToTarget}
        />
      </main>

      {/* Interactive Enquiry & TDS Drawer */}
      <EnquiryDrawer
        isOpen={enquiryOpen}
        initialMaterial={enquiryMaterial}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}

export default App;
