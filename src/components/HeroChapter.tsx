import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { FINSTER_COMPANY } from '../data/finsterContent';

interface HeroChapterProps {
  onBeginJourney: () => void;
}

export function HeroChapter({ onBeginJourney }: HeroChapterProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-char', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.035,
        ease: 'power4.out',
        delay: 0.15,
      });
      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.55,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const line1 = 'BLACK.'.split('');
  const line2 = 'REBORN.'.split('');

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative min-h-[125vh] w-full flex flex-col justify-between px-5 md:px-10 pt-24 pb-12 pointer-events-none"
    >
      {/* Subtle architectural corner frame ticks */}
      <div className="hidden md:block max-w-[1440px] w-full mx-auto relative pointer-events-none" aria-hidden="true">
        <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-charcoal/20" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-charcoal/20" />
      </div>

      {/* Top Asymmetric Editorial Framing */}
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-12 gap-4 items-start pt-2 md:pt-4 relative z-20">
        <div className="col-span-12 md:col-span-6">
          <div className="hero-fade flex items-center gap-3 mb-3">
            <span className="inline-block w-8 h-[1px] bg-finster-violet" />
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
              MATERIAL REBIRTH
            </span>
          </div>
          <h1
            aria-label="BLACK. REBORN."
            className="font-display text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.94] tracking-[0.04em] text-charcoal"
          >
            <span className="block overflow-hidden">
              {line1.map((ch, i) => (
                <span key={`l1-${i}`} className="hero-char inline-block">
                  {ch}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden">
              {line2.map((ch, i) => (
                <span
                  key={`l2-${i}`}
                  className={`hero-char inline-block ${ch === '.' ? 'text-finster-violet' : ''}`}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <div className="hero-fade col-span-12 md:col-span-4 md:col-start-9 md:text-right pt-2 md:pt-3">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite-muted">
            PATALGANGA · MUMBAI · INDIA
          </p>
          <p className="font-serif italic text-xl md:text-2xl text-charcoal mt-2">
            {FINSTER_COMPANY.heroSubheadline}
          </p>
        </div>
      </div>

      {/* Center breathing space intentionally left open for the enormous 3D photorealistic tyre */}
      <div className="h-[38vh] md:h-[44vh]" aria-hidden="true" />

      {/* Bottom Asymmetric Editorial Anchor */}
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-12 gap-6 items-end pb-6 relative z-20">
        <div className="hero-fade col-span-12 md:col-span-4 pointer-events-auto">
          <p className="text-sm md:text-[15px] font-normal text-charcoal leading-relaxed max-w-sm bg-mineral-white/85 backdrop-blur-sm p-4 border-l border-finster-violet/50">
            {FINSTER_COMPANY.heroCopy}
          </p>
        </div>

        <div className="hero-fade col-span-12 md:col-span-5 md:col-start-8 flex flex-col md:items-end gap-3 pointer-events-auto bg-mineral-white/80 backdrop-blur-sm p-3 md:bg-transparent md:p-0">
          <button
            type="button"
            onClick={onBeginJourney}
            className="group inline-flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] uppercase text-charcoal hover:text-finster-violet transition-colors"
          >
            <span>Scroll to Disintegrate &amp; Transform</span>
            <span className="w-9 h-9 rounded-full border border-charcoal/30 group-hover:border-finster-violet flex items-center justify-center transition-colors">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
