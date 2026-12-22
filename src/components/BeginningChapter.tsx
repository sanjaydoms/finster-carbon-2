export function BeginningChapter() {
  return (
    <section id="beginning" className="relative z-10 text-charcoal">
      <div className="bg-mineral-white pt-24 pb-28 md:pt-32 md:pb-40 px-5 md:px-10 bg-architectural-grid">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-center mb-16" aria-hidden="true">
            <div className="w-[1px] h-24 bg-gradient-to-b from-finster-violet/65 to-transparent" />
          </div>

          {/* Editorial Chapter Header */}
          <div className="story-reveal grid grid-cols-12 gap-8 items-end pb-16 border-b border-charcoal/12">
            <div className="col-span-12 lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block w-8 h-[1px] bg-finster-violet" />
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
                  THE MATERIAL CONTINUUM
                </span>
              </div>
              <h2 className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[0.03em]">
                EVERY END HAS A
                <br />
                <span className="font-serif italic font-normal text-graphite">New Beginning.</span>
              </h2>
            </div>

            <div className="col-span-12 lg:col-span-4">
              <p className="text-sm md:text-base font-light text-graphite leading-relaxed">
                An end-of-life tyre is not exhausted matter. Inside its vulcanized elastomer
                matrix, structural steel cord, and carbon reinforcement sit high-value industrial
                resources waiting to re-enter global manufacturing.
              </p>
            </div>
          </div>

          {/* Connected Monograph Composition: One Tyre -> Four Recovered Streams */}
          <div className="grid grid-cols-12 gap-10 lg:gap-16 pt-16 items-center">
            {/* Open Architectural Vector Schematic (No Boxed Card Frame) */}
            <div className="col-span-12 lg:col-span-6">
              <div className="relative py-4">
                <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-graphite-muted mb-6">
                  MASS-RECOVERY ARCHITECTURE · ZERO LANDFILL
                </div>

                <svg
                  viewBox="0 0 520 340"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Schematic connecting one end-of-life tyre to four recovered material streams"
                >
                  <circle cx="118" cy="170" r="88" fill="none" stroke="#121316" strokeWidth="18" />
                  <circle
                    cx="118"
                    cy="170"
                    r="88"
                    fill="none"
                    stroke="#B4B7BE"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                  <circle cx="118" cy="170" r="54" fill="none" stroke="#6B5CE7" strokeWidth="1.5" />
                  <text
                    x="118"
                    y="166"
                    textAnchor="middle"
                    fill="#121316"
                    fontSize="10"
                    fontFamily="Montserrat, sans-serif"
                    letterSpacing="2"
                  >
                    EoL
                  </text>
                  <text
                    x="118"
                    y="181"
                    textAnchor="middle"
                    fill="#52545A"
                    fontSize="9"
                    fontFamily="Montserrat, sans-serif"
                    letterSpacing="1.5"
                  >
                    TYRE
                  </text>

                  {[
                    { y: 45, code: '01 / rCB', title: 'RECOVERED CARBON BLACK', fill: '#2A2B2E' },
                    { y: 108, code: '02 / STEEL', title: 'RECOVERED STEEL', fill: '#B4B7BE' },
                    { y: 170, code: '03 / CRUMB', title: 'CRUMB RUBBER', fill: '#52545A' },
                    { y: 232, code: '04 / SHOTS', title: 'STEEL SHOTS', fill: '#CFD4DC' },
                    { y: 295, code: '05 / TPO', title: 'TIRE PYROLYSIS OIL', fill: '#D9A116' },
                  ].map((stream, i) => (
                    <g key={stream.code}>
                      <path
                        d={`M 206 170 C 265 170, 265 ${stream.y}, 322 ${stream.y}`}
                        fill="none"
                        stroke={i === 1 ? '#6B5CE7' : '#2A2B2E'}
                        strokeOpacity={i === 1 ? 0.9 : 0.35}
                        strokeWidth={i === 1 ? 1.8 : 1.2}
                      />
                      <circle
                        cx="322"
                        cy={stream.y}
                        r="5.5"
                        fill={stream.fill}
                        stroke="#121316"
                        strokeWidth="1"
                      />
                      <text
                        x="340"
                        y={stream.y - 4}
                        fill="#6B5CE7"
                        fontSize="9"
                        fontFamily="Montserrat, sans-serif"
                        letterSpacing="1.6"
                      >
                        {stream.code}
                      </text>
                      <text
                        x="340"
                        y={stream.y + 12}
                        fill="#121316"
                        fontSize="11.5"
                        fontWeight="500"
                        fontFamily="Cinzel, Georgia, serif"
                        letterSpacing="0.8"
                      >
                        {stream.title}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Editorial Manifesto + Hairlined Material Ledger (No Box Grid) */}
            <div className="col-span-12 lg:col-span-6 space-y-8">
              <blockquote className="font-serif italic text-2xl md:text-4xl leading-snug text-charcoal">
                &ldquo;Nothing inside a discarded tyre is without purpose—only waiting for precise
                engineering to liberate it.&rdquo;
              </blockquote>

              <p className="font-light text-graphite leading-relaxed">
                Finster Carbon&apos;s vertically integrated recovery model replaces linear disposal
                with closed-loop industrial regeneration. Every inbound scrap tyre yields
                reinforcing carbon, metallurgical steel, granulated rubber, shot media, and
                pyrolysis oil—channeling recovered resources back into productive manufacturing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
