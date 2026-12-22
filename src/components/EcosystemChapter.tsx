import { useState } from 'react';
import { FINSTER_COMPANY, MATERIAL_CHAPTERS } from '../data/finsterContent';
import { scrollState, notifyScrollUIIfChanged } from '../state/scrollStore';

export function EcosystemChapter() {
  const [selectedIdx, setSelectedIdx] = useState<number>(-1);

  const handleSelect = (idx: number) => {
    const next = selectedIdx === idx ? -1 : idx;
    setSelectedIdx(next);
    scrollState.ecosystemFocusIndex = next;
    notifyScrollUIIfChanged();
  };

  return (
    <section
      id="sustainability"
      aria-label="From Waste to Industrial Value"
      className="relative z-10 min-h-screen py-24 md:py-36 px-5 md:px-10 text-charcoal bg-gradient-to-b from-mineral-white via-transparent to-mineral-white"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-12 gap-8 items-center">
        {/* Left Editorial Ecosystem Controls & Verified Sustainability Pillars */}
        <div className="story-reveal col-span-12 lg:col-span-6 space-y-10 bg-mineral-white/88 backdrop-blur-md p-6 md:p-10 border border-charcoal/12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-[1px] bg-finster-violet" />
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
                CHAPTER 05 · CIRCULAR MATERIAL ECOSYSTEM
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-medium leading-[1.06] tracking-[0.03em]">
              FROM WASTE TO INDUSTRIAL VALUE.
            </h2>

            <p className="text-sm md:text-base font-light text-graphite leading-relaxed">
              Select any recovered stream below to isolate its node inside the 3D circular loop.
              Every output from Finster Carbon&apos;s pyrolysis and mechanical lines feeds directly
              back into industry with zero landfill waste.
            </p>
          </div>

          {/* Interactive 4-Material Orbital Selector */}
          <div className="grid grid-cols-2 gap-3">
            {MATERIAL_CHAPTERS.map((mat, idx) => {
              const active = selectedIdx === idx;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onMouseEnter={() => {
                    scrollState.ecosystemFocusIndex = idx;
                  }}
                  onMouseLeave={() => {
                    scrollState.ecosystemFocusIndex = selectedIdx;
                  }}
                  onClick={() => handleSelect(idx)}
                  className={`text-left p-4 border transition-all duration-300 ${
                    active
                      ? 'bg-charcoal text-mineral-white border-charcoal'
                      : 'bg-mineral-white text-charcoal border-charcoal/20 hover:border-finster-violet'
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                      active ? 'text-finster-violetSoft' : 'text-finster-violet'
                    }`}
                  >
                    {mat.shortCode}
                  </div>
                  <div className="font-display text-sm font-semibold mt-1">{mat.name}</div>
                </button>
              );
            })}
          </div>

          {/* Verified Sustainability Pillars */}
          <div className="space-y-5 pt-4 border-t border-charcoal/15">
            {FINSTER_COMPANY.sustainabilityPillars.map((pillar) => (
              <div key={pillar.code} className="grid grid-cols-12 gap-3 items-baseline">
                <div className="col-span-2 font-mono text-xs text-finster-violet">
                  {pillar.code}
                </div>
                <div className="col-span-10 space-y-1">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs md:text-sm text-graphite leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Open Stage for the 3D Circular Ring Ecosystem */}
        <div className="col-span-12 lg:col-span-6 h-[42vh] lg:h-[70vh] flex items-end justify-end pointer-events-none">
          <div className="bg-mineral-white/80 backdrop-blur-sm border border-charcoal/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-graphite">
            {selectedIdx >= 0
              ? `FOCUSING STREAM: ${MATERIAL_CHAPTERS[selectedIdx].name}`
              : 'CLOSED-LOOP · FOUR RECOVERED MATERIAL STREAMS'}
          </div>
        </div>
      </div>
    </section>
  );
}
