import { FINSTER_COMPANY } from '../data/finsterContent';

export function AboutChapter() {
  return (
    <section
      id="about"
      className="relative z-10 bg-gradient-to-b from-mineral-grey/80 via-mineral-grey to-mineral-white text-charcoal py-28 md:py-40 px-5 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto space-y-20">
        {/* Editorial Company Headline */}
        <div className="story-reveal grid grid-cols-12 gap-8 items-end pb-14 border-b border-charcoal/12">
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-8 h-[1px] bg-finster-violet" />
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
                ACT V · OUR HOUSE — FINSTER CARBON
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-medium leading-[1.04] tracking-[0.03em]">
              ENGINEERING VALUE FROM WHAT ALREADY EXISTS.
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:text-right">
            <div className="inline-block rounded-full border border-charcoal/25 px-5 py-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-charcoal">
              {FINSTER_COMPANY.certification}
            </div>
          </div>
        </div>

        {/* Open Architectural Typographic Metrics Frieze (No Box Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-charcoal/15">
          {FINSTER_COMPANY.verifiedMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`space-y-3 ${idx > 0 ? 'lg:pl-10' : ''} lg:pr-8`}
            >
              <div className="font-mono text-[10px] tracking-[0.22em] text-finster-violet uppercase">
                0{idx + 1}
              </div>
              <div className="font-display text-4xl md:text-5xl font-medium tracking-[0.02em] text-charcoal">
                {metric.value}
              </div>
              <p className="text-xs md:text-sm font-light text-graphite leading-relaxed">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Asymmetric Editorial Dossier: Story + Mission/Vision */}
        <div className="grid grid-cols-12 gap-12 items-start pt-6 border-t border-charcoal/12">
          <div className="col-span-12 lg:col-span-6 space-y-8 pt-6">
            <h3 className="font-serif italic text-3xl md:text-4xl leading-snug text-charcoal">
              Vertically integrated tyre recovery and carbon black engineering based in
              Maharashtra, India.
            </h3>
            <p className="font-light text-graphite leading-relaxed">
              Operating as <strong className="font-medium text-charcoal">{FINSTER_COMPANY.legalName}</strong>,
              Finster Carbon unites scrap tyre collection logistics, mechanical processing, and
              precision thermal pyrolysis under a single roof. By controlling every step from
              inbound end-of-life tyres to refined secondary raw materials, Finster delivers
              consistent industrial feedstocks at commercial scale.
            </p>

            {/* Hairlined Operational Footprint */}
            <div className="pt-6 border-t border-charcoal/12 space-y-5">
              <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-finster-violet">
                OPERATIONAL FOOTPRINT
              </div>
              <div className="grid sm:grid-cols-2 gap-8 text-xs font-light text-graphite leading-relaxed">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-charcoal font-medium mb-1.5">
                    Manufacturing &amp; Recovery Plant
                  </div>
                  <p>{FINSTER_COMPANY.plantAddress}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-charcoal font-medium mb-1.5">
                    Corporate Office
                  </div>
                  <p>{FINSTER_COMPANY.corporateAddress}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission, Vision & Quality Standards */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 space-y-8 pt-6">
            <div className="space-y-2.5">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-graphite-muted">
                I · MISSION
              </div>
              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                {FINSTER_COMPANY.mission}
              </p>
            </div>

            <div className="border-t border-charcoal/12 pt-7 space-y-2.5">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-graphite-muted">
                II · VISION &amp; PHILOSOPHY
              </div>
              <p className="text-base md:text-lg font-light text-charcoal leading-relaxed">
                {FINSTER_COMPANY.vision}
              </p>
            </div>

            <div className="border-t border-charcoal/12 pt-7 space-y-2.5">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-graphite-muted">
                III · TESTING &amp; QUALITY STANDARDS
              </div>
              <p className="text-sm font-light text-graphite leading-relaxed">
                Certified under <strong className="font-medium text-charcoal">ISO 9001:2015</strong> for
                quality management systems. Recovered Carbon Black grades are characterized against
                standard ASTM testing protocols (ASTM D 2414, D 1510, D 1513, and D 1514).{' '}
                <span className="font-mono text-[10.5px] text-graphite-muted block mt-2">
                  [Additional facility imagery &amp; signed grade certificates pending client approval]
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
