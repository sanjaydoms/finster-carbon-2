import { useEffect, useState } from 'react';
import { PROCESS_STAGES } from '../data/finsterContent';
import { scrollState, subscribeScrollUI } from '../state/scrollStore';

export function ProcessChapter() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const sync = () => setActiveStage(scrollState.activeProcessStage);
    sync();
    return subscribeScrollUI(sync);
  }, []);

  return (
    <section
      id="process"
      aria-label="Engineered Through Transformation"
      className="relative z-10 bg-mineral-white text-charcoal pt-12 pb-32 md:pt-16 md:pb-40 px-5 md:px-10"
    >
      <div className="flex justify-center mb-14" aria-hidden="true">
        <div className="w-[1px] h-24 bg-gradient-to-b from-finster-violet/55 to-transparent" />
      </div>

      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Left Editorial Overview + Vertical 5-Stage Index */}
          <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28 space-y-8 p-2 md:p-4 border-l border-finster-violet/60 pl-6 md:pl-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-8 h-[1px] bg-finster-violet" />
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
                  RECOVERY ARCHITECTURE
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-medium leading-[1.06] tracking-[0.03em]">
                ENGINEERED THROUGH TRANSFORMATION.
              </h2>

              <p className="text-sm md:text-base font-light text-graphite leading-relaxed">
                From dedicated fleet collection to oxygen-free thermal pyrolysis and precision
                product separation, every stage operates under ISO 9001:2015 oversight with
                syngas-fired reactors and 850 °C VOC thermal oxidation.
              </p>
            </div>
          </div>

          {/* Right Scroll-Driven 5 Violet Glassmorphic Stage Cards */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 space-y-8 md:space-y-10">
            {PROCESS_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStage;
              return (
                <article
                  key={stage.index}
                  data-process-stage={idx}
                  className={`transition-all duration-500 p-8 md:p-10 backdrop-blur-xl border text-white ${
                    isCurrent
                      ? 'bg-finster-violet/90 border-white/35 shadow-[0_24px_60px_rgba(107,92,231,0.32)] scale-[1.01]'
                      : 'bg-finster-violet/70 border-white/20 shadow-[0_12px_32px_rgba(107,92,231,0.16)] opacity-90'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-3xl text-white/45">{stage.index}</span>
                      <h3 className="font-display text-lg md:text-xl font-medium tracking-[0.06em] text-white">
                        {stage.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase">
                      {stage.subtitle}
                    </span>
                  </div>

                  <p className="text-sm md:text-base font-light text-white/95 leading-relaxed mb-6">
                    {stage.description}
                  </p>

                  <div className="pt-4 border-t border-white/20 font-mono text-[10.5px] tracking-[0.14em] uppercase text-white/90">
                    {stage.verifiedDetail}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
