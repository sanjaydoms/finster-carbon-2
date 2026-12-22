import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { FINSTER_COMPANY } from '../data/finsterContent';
import { FinsterLogo } from './FinsterLogo';
import { MagneticButton } from './MagneticButton';

interface FinaleFooterChapterProps {
  onOpenEnquiry: () => void;
  onNavigate: (targetId: string) => void;
}

export function FinaleFooterChapter({ onOpenEnquiry, onNavigate }: FinaleFooterChapterProps) {
  return (
    <section
      id="contact"
      aria-label="The Next Life of Materials Starts Here"
      className="relative z-10 text-charcoal"
    >
      {/* Cinematic Finale Stage (allows persistent 3D circular ring to pull back behind/above) */}
      <div className="min-h-[85vh] flex flex-col justify-between py-24 md:py-32 px-5 md:px-10">
        <div className="story-reveal max-w-[1440px] w-full mx-auto text-center space-y-6 bg-mineral-white/75 backdrop-blur-sm py-10 px-4 border border-charcoal/10">
          <div className="inline-flex items-center gap-3">
            <span className="inline-block w-6 h-[1px] bg-finster-violet" />
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-graphite">
              CIRCULAR PARTNERSHIP
            </span>
            <span className="inline-block w-6 h-[1px] bg-finster-violet" />
          </div>

          <h2 className="font-display text-[clamp(2.3rem,5.4vw,5.1rem)] font-medium leading-[1.02] tracking-[0.04em] max-w-5xl mx-auto">
            THE NEXT LIFE OF MATERIALS STARTS HERE.
          </h2>

          <p className="font-serif italic text-2xl md:text-3xl text-graphite">
            Let&apos;s build a more circular industrial future together.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <MagneticButton onClick={onOpenEnquiry} variant="primary">
              <span>Discuss Your Requirements</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                window.location.href = `mailto:${FINSTER_COMPANY.email}`;
              }}
              variant="secondary"
            >
              <span>Contact Finster</span>
            </MagneticButton>
          </div>
        </div>

        {/* Breathing gap for the retreating 3D circular composition */}
        <div className="h-[26vh] md:h-[32vh]" aria-hidden="true" />
      </div>

      {/* Architectural Footer — Dubey Perfumers lowered editorial cadence */}
      <footer className="bg-black text-mineral-white pt-24 pb-14 px-5 md:px-10 border-t border-mineral-white/12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-12 gap-10 pb-16 border-b border-mineral-white/12 items-start">
            {/* Brand & Legal Info */}
            <div className="col-span-12 lg:col-span-4 space-y-5">
              <FinsterLogo inverted />
              <p className="text-sm font-light text-silver-metallic leading-relaxed max-w-sm">
                {FINSTER_COMPANY.legalName} — Vertically integrated end-of-life tyre recovery,
                producing Tire Pyrolysis Oil, Recovered Carbon Black, Recovered Steel, and Crumb
                Rubber under a zero-waste circular economy framework.
              </p>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-finster-violetSoft">
                {FINSTER_COMPANY.certification}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="col-span-6 md:col-span-4 lg:col-span-2 space-y-3">
              <h4 className="font-display text-[11px] font-semibold tracking-[0.25em] uppercase text-finster-violetSoft mb-5">
                NAVIGATION
              </h4>
              {[
                { label: 'Home', target: '#hero' },
                { label: 'Transformation', target: '#transformation' },
                { label: 'New Beginning', target: '#beginning' },
                { label: 'Process', target: '#process' },
                { label: 'Contact', target: '#contact' },
              ].map((link) => (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  className="block text-[13px] font-light text-silver-bright/75 hover:text-finster-violetSoft hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Products Jump Links */}
            <div className="col-span-6 md:col-span-4 lg:col-span-2 space-y-3">
              <h4 className="font-display text-[11px] font-semibold tracking-[0.25em] uppercase text-finster-violetSoft mb-5">
                MATERIALS
              </h4>
              {[
                { label: 'Recovered Carbon Black', target: '#products-rcb' },
                { label: 'Recovered Steel', target: '#products-steel' },
                { label: 'Crumb Rubber', target: '#products-crumb' },
                { label: 'Steel Shots', target: '#products-steel-shots' },
                { label: 'Tire Pyrolysis Oil', target: '#products-oil' },
              ].map((link) => (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  className="block text-[13px] font-light text-silver-bright/75 hover:text-finster-violetSoft hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Verified Contact & Locations */}
            <div className="col-span-12 md:col-span-4 lg:col-span-4 space-y-4">
              <h4 className="font-display text-[11px] font-semibold tracking-[0.25em] uppercase text-finster-violetSoft mb-5">
                CONTACT &amp; FACILITIES
              </h4>

              <a
                href={`mailto:${FINSTER_COMPANY.email}`}
                className="flex items-center gap-3 text-sm text-silver-bright hover:text-finster-violetSoft transition-colors"
              >
                <Mail className="w-4 h-4 text-finster-violetSoft shrink-0" />
                <span>{FINSTER_COMPANY.email}</span>
              </a>

              <a
                href={`tel:${FINSTER_COMPANY.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm text-silver-bright hover:text-finster-violetSoft transition-colors"
              >
                <Phone className="w-4 h-4 text-finster-violetSoft shrink-0" />
                <span>{FINSTER_COMPANY.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-xs text-silver-metallic leading-relaxed pt-1">
                <MapPin className="w-4 h-4 text-finster-violetSoft shrink-0 mt-0.5" />
                <div>
                  <span className="block text-silver-bright font-medium mb-0.5">
                    Plant Address:
                  </span>
                  {FINSTER_COMPANY.plantAddress}
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-silver-metallic leading-relaxed">
                <MapPin className="w-4 h-4 text-silver-metallic shrink-0 mt-0.5" />
                <div>
                  <span className="block text-silver-bright font-medium mb-0.5">
                    Corporate Office:
                  </span>
                  {FINSTER_COMPANY.corporateAddress}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-silver-metallic">
            <div>
              © {new Date().getFullYear()} {FINSTER_COMPANY.brandName} ({FINSTER_COMPANY.legalName}). All rights reserved.
            </div>
            <div className="tracking-[0.16em] uppercase">
              BLACK. REBORN. · ONE TYRE. FOUR TRANSFORMATIONS.
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
