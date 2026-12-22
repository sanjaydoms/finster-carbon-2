import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { FinsterLogo } from './FinsterLogo';
import { scrollState, subscribeScrollUI } from '../state/scrollStore';

interface NavigationProps {
  onNavigate: (targetId: string) => void;
  onOpenEnquiry: (materialId?: string) => void;
}

const NAV_LINKS = [
  { roman: 'I', label: 'Home', subtitle: 'Black. Reborn. — End-of-life tyre transformation', target: '#hero' },
  { roman: 'II', label: 'Transformation', subtitle: 'Tyre → Oil → rCB → Steel → Crumb Rubber', target: '#transformation' },
  { roman: 'III', label: 'New Beginning', subtitle: 'From discarded matter to recovered resources', target: '#beginning' },
  { roman: 'IV', label: 'Recovery Process', subtitle: 'Collection, sorting, oxygen-free pyrolysis & separation', target: '#process' },
  { roman: 'V', label: 'Contact', subtitle: 'Patalganga Plant & Mumbai Corporate Office', target: '#contact' },
];

export function Navigation({ onNavigate, onOpenEnquiry }: NavigationProps) {
  const [progress, setProgress] = useState(0);
  const [isDarkStage, setIsDarkStage] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setProgress(scrollState.globalProgress);
      const dark =
        scrollState.canvasMode === 'hero-transform' &&
        scrollState.heroProgress > 0.55 &&
        scrollState.canvasOpacity > 0.45;
      setIsDarkStage(dark);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const unsub = subscribeScrollUI(() => {
      setProgress(scrollState.globalProgress);
    });
    return () => {
      cancelAnimationFrame(raf);
      unsub();
    };
  }, []);

  const handleLinkClick = (target: string) => {
    setDrawerOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-500 backdrop-blur-xl ${
          isDarkStage
            ? 'bg-charcoal/45 text-mineral-white border-b border-mineral-white/10'
            : 'bg-mineral-white/65 text-charcoal border-b border-charcoal/10'
        }`}
      >
        {/* Subtle Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[1.5px] bg-finster-violet transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-full flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            aria-label="Finster Carbon Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-finster-violet"
          >
            <FinsterLogo inverted={isDarkStage} />
          </a>

          {/* Center Architectural Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Home', target: '#hero' },
              { label: 'Transformation', target: '#transformation' },
              { label: 'New Beginning', target: '#beginning' },
              { label: 'Process', target: '#process' },
              { label: 'Contact', target: '#contact' },
            ].map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
                className={`font-mono text-[10.5px] font-normal tracking-[0.22em] uppercase transition-colors duration-200 hover:text-finster-violet ${
                  isDarkStage ? 'text-silver-bright' : 'text-graphite'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Pill Enquiry CTA + Full-Screen Index Menu Trigger */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase px-5 py-2 border transition-all duration-300 ${
                isDarkStage
                  ? 'border-finster-violetSoft text-mineral-white hover:bg-finster-violet hover:border-finster-violet'
                  : 'border-charcoal/40 text-charcoal hover:bg-finster-violet hover:text-mineral-white hover:border-finster-violet'
              }`}
            >
              <span>Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? 'Close chapter index' : 'Open chapter index'}
              aria-expanded={drawerOpen}
              className={`inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.22em] uppercase px-3 py-2 border transition-colors ${
                isDarkStage
                  ? 'border-mineral-white/20 text-mineral-white hover:border-finster-violetSoft'
                  : 'border-charcoal/20 text-charcoal hover:border-finster-violet'
              }`}
            >
              <span className="hidden md:inline">Index</span>
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Full-Screen Chapter Index Drawer (inspired by Dubey Perfumers) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Index"
          className="fixed inset-0 z-[65] bg-charcoal-deep text-mineral-white flex flex-col justify-between overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 py-6 flex items-center justify-between border-b border-mineral-white/10">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm tracking-[0.24em] uppercase">
                FINSTER CARBON
              </span>
              <span className="hidden sm:inline text-silver-metallic/40">|</span>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.24em] uppercase text-silver-metallic">
                CHAPTERS OF TRANSFORMATION
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close chapter index"
              className="p-2.5 rounded-full border border-mineral-white/20 hover:border-finster-violetSoft hover:text-finster-violetSoft transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Chapter Index List with Roman Numerals */}
          <nav
            aria-label="Full Chapter Index"
            className="max-w-[1440px] w-full mx-auto px-6 md:px-12 py-8 md:py-12 divide-y divide-mineral-white/10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
                className="group py-4 md:py-5 flex items-baseline justify-between gap-6 transition-colors"
              >
                <div className="flex items-baseline gap-6 md:gap-10">
                  <span className="font-display text-xs md:text-sm text-finster-violetSoft w-8 shrink-0">
                    {item.roman}
                  </span>
                  <div>
                    <div className="font-display text-2xl sm:text-3xl md:text-4xl font-normal tracking-wide text-mineral-white group-hover:text-finster-violetSoft transition-colors">
                      {item.label}
                    </div>
                    <div className="font-sans text-xs md:text-sm font-light text-silver-metallic mt-1">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-silver-metallic/50 group-hover:text-finster-violetSoft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            ))}
          </nav>

          {/* Bottom Bar */}
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 py-6 border-t border-mineral-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-silver-metallic">
              PATALGANGA · MATUNGA WEST, MUMBAI · ISO 9001:2015
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-[11px] text-silver-bright">
                bp@finstercarbon.com · +91 9967517738
              </span>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenEnquiry();
                }}
                className="rounded-full px-6 py-2.5 border border-finster-violetSoft text-finster-violetSoft font-mono text-[10px] tracking-[0.2em] uppercase hover:bg-finster-violet hover:text-mineral-white hover:border-finster-violet transition-colors"
              >
                Discuss Requirements
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
