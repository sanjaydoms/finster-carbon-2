import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { FINSTER_COMPANY, MATERIAL_CHAPTERS } from '../data/finsterContent';

interface EnquiryDrawerProps {
  isOpen: boolean;
  initialMaterial?: string;
  onClose: () => void;
}

export function EnquiryDrawer({ isOpen, initialMaterial = 'Tire Pyrolysis Oil', onClose }: EnquiryDrawerProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [material, setMaterial] = useState(initialMaterial);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setMaterial(initialMaterial);
  }, [initialMaterial]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid business email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const mailtoSubject = encodeURIComponent(`Material Enquiry — ${material} (${company || name || 'Finster Carbon'})`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nMaterial of Interest: ${material}\n\nRequirements:\n${message}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-drawer-title"
      className="fixed inset-0 z-[70] flex justify-end bg-charcoal/60 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-xl bg-mineral-white text-charcoal h-full overflow-y-auto p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between border-b border-charcoal/15 pb-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-finster-violet">
                DIRECT INDUSTRIAL ENQUIRY
              </p>
              <h2 id="enquiry-drawer-title" className="font-display text-3xl font-semibold tracking-editorial mt-2">
                Discuss Your Requirements
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close enquiry drawer"
              className="p-2 border border-charcoal/15 hover:bg-charcoal hover:text-mineral-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="py-14 space-y-6">
              <CheckCircle2 className="w-10 h-10 text-finster-violet" />
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-semibold">Enquiry Prepared</h3>
                <p className="text-sm text-graphite leading-relaxed">
                  Thank you, <span className="font-medium text-charcoal">{name}</span>. Your requirement summary for{' '}
                  <span className="font-medium text-charcoal">{material}</span> is ready. You can also send this
                  directly via your mail client to Finster Carbon&apos;s technical desk or reach us by phone.
                </p>
              </div>

              <div className="bg-mineral-grey p-5 space-y-2 font-mono text-xs text-graphite">
                <div>EMAIL: {FINSTER_COMPANY.email}</div>
                <div>PHONE: {FINSTER_COMPANY.phone}</div>
                <div>MATERIAL: {material}</div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${FINSTER_COMPANY.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center gap-2 bg-charcoal text-mineral-white px-6 py-3.5 font-mono text-xs tracking-[0.16em] uppercase hover:bg-finster-violet transition-colors"
                >
                  Open in Email Client <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3.5 border border-charcoal/25 font-mono text-xs tracking-[0.16em] uppercase hover:border-charcoal"
                >
                  Edit Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              {error && (
                <div role="alert" className="p-3 bg-charcoal text-mineral-white text-xs font-mono">
                  {error}
                </div>
              )}

              <div>
                <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-2">
                  Recovered Material / Stream
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[...MATERIAL_CHAPTERS.map((m) => m.name), 'ALL FIVE MATERIALS'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMaterial(option)}
                      className={`text-left px-3 py-2.5 border font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                        material === option
                          ? 'bg-charcoal text-mineral-white border-charcoal'
                          : 'bg-transparent text-graphite border-charcoal/20 hover:border-charcoal'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-mineral-grey/60 border border-charcoal/20 px-4 py-3 text-sm focus:outline-none focus:border-finster-violet"
                  />
                </div>
                <div>
                  <label htmlFor="enq-company" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    id="enq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full bg-mineral-grey/60 border border-charcoal/20 px-4 py-3 text-sm focus:outline-none focus:border-finster-violet"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-email" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-1.5">
                    Business Email *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-mineral-grey/60 border border-charcoal/20 px-4 py-3 text-sm focus:outline-none focus:border-finster-violet"
                  />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full bg-mineral-grey/60 border border-charcoal/20 px-4 py-3 text-sm focus:outline-none focus:border-finster-violet"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enq-msg" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-graphite mb-1.5">
                  Application, Volume &amp; TDS Request
                </label>
                <textarea
                  id="enq-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify target application, grade or Technical Data Sheet (TDS) requirements, and monthly tonnage..."
                  className="w-full bg-mineral-grey/60 border border-charcoal/20 px-4 py-3 text-sm focus:outline-none focus:border-finster-violet"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-charcoal text-mineral-white py-4 font-mono text-xs tracking-[0.18em] uppercase hover:bg-finster-violet transition-colors flex items-center justify-center gap-3"
              >
                <span>Submit Material Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        <div className="pt-8 mt-8 border-t border-charcoal/10 text-xs text-graphite space-y-1">
          <div className="font-mono uppercase tracking-[0.14em] text-[10px] text-graphite-muted">
            {FINSTER_COMPANY.legalName}
          </div>
          <div>Direct Desk: {FINSTER_COMPANY.email} · {FINSTER_COMPANY.phone}</div>
        </div>
      </div>
    </div>
  );
}
