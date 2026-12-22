import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIAL_SECTORS } from '../data/finsterContent';

interface ApplicationsChapterProps {
  onEnquireSector: (materialName: string) => void;
}

export function ApplicationsChapter({ onEnquireSector }: ApplicationsChapterProps) {
  const [hoveredSector, setHoveredSector] = useState<number>(0);

  return (
    <section
      id="applications"
      aria-label="Materials That Move Industries Forward"
      className="relative z-10 bg-mineral-white text-charcoal py-24 md:py-36 px-5 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="story-reveal grid grid-cols-12 gap-8 items-end pb-14 border-b border-charcoal/15">
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-8 h-[1px] bg-finster-violet" />
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
                CHAPTER 06 · INDUSTRIAL APPLICATIONS
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[1.05] tracking-[0.03em]">
              MATERIALS THAT MOVE INDUSTRIES FORWARD.
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <p className="text-sm md:text-base font-light text-graphite leading-relaxed">
              Verified end-use applications across rubber compounding, thermal energy, polymer
              masterbatch, metallurgical recycling, and road infrastructure.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Ledger (No Generic 3-Column Card Grid) */}
        <div className="grid grid-cols-12 gap-10 pt-12 items-start">
          {/* Interactive Architectural Material-to-Industry Index */}
          <div className="col-span-12 lg:col-span-7 divide-y divide-charcoal/15 border-b border-charcoal/15">
            {INDUSTRIAL_SECTORS.map((item, idx) => {
              const active = hoveredSector === idx;
              return (
                <div
                  key={item.index}
                  onMouseEnter={() => setHoveredSector(idx)}
                  onFocus={() => setHoveredSector(idx)}
                  className={`py-7 md:py-9 transition-colors duration-300 cursor-pointer ${
                    active ? 'bg-mineral-grey/45 px-4 -mx-4' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-finster-violet">
                          {item.index}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {item.materials.map((m) => (
                            <span
                              key={m}
                              className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-0.5 border border-charcoal/20 text-graphite"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-charcoal">
                        {item.sector}
                      </h3>

                      <p className="text-sm md:text-[15px] text-graphite leading-relaxed max-w-2xl">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEnquireSector(item.materials[0])}
                      aria-label={`Enquire about ${item.sector}`}
                      className="shrink-0 w-10 h-10 rounded-full border border-charcoal/20 flex items-center justify-center hover:bg-finster-violet hover:border-finster-violet hover:text-mineral-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Editorial Specimen Frame */}
          <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-charcoal text-mineral-white p-8 md:p-10 space-y-8">
              <div className="flex items-center justify-between border-b border-mineral-white/15 pb-4">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-finster-violetSoft">
                  SECTOR SPECIMEN · {INDUSTRIAL_SECTORS[hoveredSector].index}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-silver-metallic">
                  FINSTER CARBON
                </span>
              </div>

              {/* Architectural Material Texture Representation */}
              <div className="relative h-56 border-y border-mineral-white/15 bg-charcoal-deep overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 360 180" className="w-full h-full opacity-95" aria-hidden="true">
                  <defs>
                    <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(244,243,240,0.05)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="360" height="180" fill="url(#gridPattern)" />

                  {/* Distinct architectural geometry per industrial sector */}
                  {hoveredSector === 0 && (
                    <g>
                      {[34, 48, 62, 76].map((r, i) => (
                        <circle
                          key={r}
                          cx="180"
                          cy="90"
                          r={r}
                          fill="none"
                          stroke={i === 1 ? '#6B5CE7' : '#B4B7BE'}
                          strokeWidth={i === 1 ? '1.6' : '0.8'}
                          strokeDasharray={i % 2 === 0 ? 'none' : '4 5'}
                        />
                      ))}
                    </g>
                  )}
                  {hoveredSector === 1 && (
                    <g>
                      {[-24, -8, 8, 24].map((dy, i) => (
                        <path
                          key={dy}
                          d={`M 30 ${90 + dy} Q 105 ${65 + dy}, 180 ${90 + dy} T 330 ${90 + dy}`}
                          fill="none"
                          stroke={i === 1 ? '#6B5CE7' : '#B4B7BE'}
                          strokeWidth={i === 1 ? '1.8' : '0.9'}
                          opacity={0.85}
                        />
                      ))}
                    </g>
                  )}
                  {hoveredSector === 2 && (
                    <g>
                      {[-45, -15, 15, 45].map((dx) =>
                        [-25, 0, 25].map((dy) => (
                          <circle
                            key={`${dx}-${dy}`}
                            cx={180 + dx}
                            cy={90 + dy}
                            r={dx === 15 && dy === 0 ? 5 : 2.5}
                            fill={dx === 15 && dy === 0 ? '#6B5CE7' : '#B4B7BE'}
                          />
                        ))
                      )}
                      <circle cx="180" cy="90" r="68" fill="none" stroke="#6B5CE7" strokeWidth="1" opacity="0.6" />
                    </g>
                  )}
                  {hoveredSector === 3 && (
                    <g>
                      <polygon
                        points="180,26 244,90 180,154 116,90"
                        fill="none"
                        stroke="#6B5CE7"
                        strokeWidth="1.4"
                      />
                      <polygon
                        points="180,44 226,90 180,136 134,90"
                        fill="none"
                        stroke="#B4B7BE"
                        strokeWidth="0.9"
                        strokeDasharray="3 4"
                      />
                    </g>
                  )}

                  <line x1="36" y1="90" x2="324" y2="90" stroke="rgba(244,243,240,0.16)" strokeWidth="1" />
                  <rect x="76" y="77" width="208" height="26" fill="#0A0B0D" fillOpacity="0.82" />
                  <text
                    x="180"
                    y="94"
                    textAnchor="middle"
                    fill="#F4F3F0"
                    fontSize="10.5"
                    fontFamily="Montserrat, sans-serif"
                    letterSpacing="2.5"
                  >
                    {INDUSTRIAL_SECTORS[hoveredSector].materials[0].toUpperCase()}
                  </text>
                </svg>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-silver-metallic">
                  PRIMARY APPLICATION FOCUS
                </div>
                <p className="font-serif italic text-2xl text-mineral-white leading-snug">
                  {INDUSTRIAL_SECTORS[hoveredSector].sector}
                </p>
                <p className="text-xs text-silver-metallic leading-relaxed">
                  {INDUSTRIAL_SECTORS[hoveredSector].summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEnquireSector(INDUSTRIAL_SECTORS[hoveredSector].materials[0])}
                className="w-full rounded-full py-3.5 border border-mineral-white/25 font-mono text-[10.5px] tracking-[0.2em] uppercase hover:bg-finster-violet hover:border-finster-violet transition-colors"
              >
                Request Application Sample
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
