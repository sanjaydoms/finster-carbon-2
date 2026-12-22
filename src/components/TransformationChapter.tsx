import { ArrowUpRight } from 'lucide-react';
import { MATERIAL_CHAPTERS } from '../data/finsterContent';

interface TransformationChapterProps {
  onSelectMaterialStep: (index: number) => void;
  onRequestTDS: (materialName: string) => void;
}

export function TransformationChapter({
  onRequestTDS,
}: TransformationChapterProps) {
  return (
    <section
      id="transformation"
      aria-label="One Tyre. Four Material Transformations."
      className="relative w-full text-mineral-white"
    >
      {/* Desktop: Continuous One-by-One Product Scroll Track alongside Pinned 3D Viewport */}
      <div className="hidden md:block relative">
        <div className="max-w-[1440px] mx-auto px-10 grid grid-cols-12 gap-8">
          {/* Left Continuous Scrolling Narrative Column */}
          <div className="col-span-6 lg:col-span-5 relative z-10">
            {MATERIAL_CHAPTERS.map((mat, idx) => (
              <article
                key={mat.id}
                id={`products-${mat.id}`}
                data-product-chapter={idx}
                className="min-h-screen flex flex-col justify-center py-20"
              >
                <div className="product-chapter-inner space-y-5 will-change-transform bg-charcoal/45 backdrop-blur-md border-l border-finster-violetSoft/70 pl-7 pr-6 py-7">
                  <h2 className="font-display text-4xl lg:text-5xl font-medium leading-[1.04] tracking-[0.03em] text-mineral-white">
                    {mat.name}
                  </h2>

                  <p className="font-serif italic text-xl lg:text-2xl text-silver-bright">
                    {mat.supportingLine}
                  </p>

                  <p className="text-sm lg:text-[15px] font-light text-silver-metallic leading-relaxed max-w-lg">
                    {mat.description}
                  </p>

                  {/* Verified Characteristics & Applications */}
                  <div className="pt-3 border-t border-mineral-white/15 grid grid-cols-1 gap-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-silver-metallic mb-2">
                        VERIFIED APPLICATIONS
                      </div>
                      <ul className="space-y-1.5 text-xs lg:text-sm font-light text-silver-bright">
                        {mat.applications.slice(0, 4).map((app) => (
                          <li key={app} className="flex items-start gap-2.5">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-finster-violetSoft shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-silver-metallic">
                        {mat.standardsNote}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.08em] text-silver-metallic/75 italic">
                        {mat.tdsPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onRequestTDS(mat.name)}
                      className="inline-flex items-center gap-2.5 rounded-full font-mono text-[10.5px] tracking-[0.2em] uppercase px-6 py-3 border border-mineral-white/35 text-mineral-white hover:bg-finster-violet hover:border-finster-violet transition-colors"
                    >
                      <span>Request Specification &amp; Sample</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right Pinned 3D Stage Breathing Column */}
          <div className="col-span-6 lg:col-span-7" aria-hidden="true" />
        </div>
      </div>

      {/* Mobile Experience: Smooth One-by-One Scroll Chapters under Sticky 3D Stage */}
      <div className="md:hidden relative pb-12">
        <div className="h-[46vh]" aria-hidden="true" />

        <div className="px-5 space-y-14 relative z-10">
          {MATERIAL_CHAPTERS.map((mat, idx) => (
            <article
              key={mat.id}
              data-mobile-material={idx}
              className="bg-charcoal/85 backdrop-blur-md border border-mineral-white/12 p-6 space-y-4"
            >
              <h2 className="font-display text-3xl font-medium tracking-[0.03em]">
                {mat.name}
              </h2>
              <p className="font-serif italic text-lg text-silver-bright">
                {mat.supportingLine}
              </p>
              <p className="text-sm font-light text-silver-metallic leading-relaxed">
                {mat.description}
              </p>
              <ul className="space-y-1.5 text-xs font-light text-silver-bright pt-2 border-t border-mineral-white/10">
                {mat.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-finster-violetSoft shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onRequestTDS(mat.name)}
                className="w-full rounded-full py-3 border border-mineral-white/30 font-mono text-[10.5px] tracking-[0.18em] uppercase hover:bg-finster-violet hover:border-finster-violet transition-colors"
              >
                Request TDS &amp; Sample
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
