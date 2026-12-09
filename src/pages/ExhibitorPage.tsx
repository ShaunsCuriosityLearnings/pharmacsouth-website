import React, { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Download,
  Check,
  ShieldCheck,
  AlertCircle,
  Award,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import FaqAccordion from '../components/common/FaqAccordion';
import StallCalculator from '../components/exhibitors/StallCalculator';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../services/leadService';
import { validateRegistrationFields } from '../utils/validation';
import {
  EVENT_DETAILS,
  STALL_RATES,
  EXHIBITOR_BENEFITS,
  EXHIBITOR_PROFILE_CATEGORIES,
  FAQS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface ExhibitorPageProps {
  onOpenModal: (tab: ModalTab, prefill?: { stallSize?: string; stallType?: string }) => void;
}

const BENEFIT_VISUALS = [
  '/assets/images/7-1.webp',
  '/assets/images/4-1.webp',
  '/assets/images/pavilion-02.jpg',
  '/assets/images/1-1.webp',
];

const ExhibitorPage: React.FC<ExhibitorPageProps> = ({ onOpenModal }) => {
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    stallSize: '18',
    stallType: 'Shell Space' as 'Shell Space' | 'Bare Space',
    firstName: '',
    lastName: '',
    company: '',
    designation: '',
    mobile: '',
    email: '',
    city: '',
    heardFrom: '',
  });

  const activeRate =
    formData.stallType === 'Shell Space' ? STALL_RATES.shellPerSqm : STALL_RATES.barePerSqm;
  const estBase = (Number(formData.stallSize) || 18) * activeRate;

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSubmitError(null);

    const vMap = validateRegistrationFields({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      mobile: formData.mobile,
      company: formData.company,
      requireCompany: true,
    });
    const vErrors = Object.values(vMap);
    if (vErrors.length > 0) {
      setErrors(vErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await submitLead({
      formType: 'exhibitor',
      source: 'Exhibitor Page Hero Form',
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      company: formData.company.trim(),
      designation: formData.designation.trim() || undefined,
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      city: formData.city.trim() || undefined,
      stallSize: `${formData.stallSize} sqm`,
      stallType: formData.stallType,
      heardFrom: formData.heardFrom || undefined,
    });
    setIsSubmitting(false);

    if (result.success) {
      setHeroSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
          `Unable to submit right now. Please contact ${EVENT_DETAILS.email} or ${EVENT_DETAILS.phone}.`
      );
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Book Your Stall & Exhibitor Prospectus | PHARMAC SOUTH 2027"
        description="Exhibit at Pharmac South 2027 (09 – 10 July 2027, Chennai Trade Centre). View Shell & Bare stall tariffs, MSME PMS calculator, and showcase to 10,000+ pharma buyers."
        canonical="https://pharmacsouth.com/for-exhibitors"
      />

      {/* 1. SPLIT COMMERCIAL PROSPECTUS HERO (Single Primary Exhibitor Form) */}
      <section className="bg-pharma-navy text-white py-12 sm:py-16 lg:py-20">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7-Column Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left pt-2">
            <p className="editorial-kicker-light">
              For Exhibitors &middot; {EVENT_DETAILS.dates}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-heading leading-[1.12]">
              Connect, Collaborate &amp; Grow at Pharmac South 2027
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Reserve exhibition space across 5,000 sqm in Hall 3A &amp; 3B, Chennai Trade Centre.
              Meet managing directors, plant heads, QA/QC directors, and CDMO procurement leaders
              from across South India.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#tariff-calculator"
                className="h-10 px-5 bg-white text-pharma-navy hover:bg-slate-100 font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Tariff &amp; MSME Calculator</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={EVENT_DETAILS.pdfs.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 border border-white/25 hover:border-white text-white font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Download Brochure (PDF)</span>
              </a>
            </div>

            <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  ₹11,500
                </p>
                <p className="text-xs text-slate-300 mt-1">Shell / sqm + GST</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  ₹11,000
                </p>
                <p className="text-xs text-slate-300 mt-1">Bare / sqm + GST</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  10,000+
                </p>
                <p className="text-xs text-slate-300 mt-1">B2B Visitors</p>
              </div>
            </div>
          </div>

          {/* Right 5-Column Stall Booking Form */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-sm p-6 sm:p-7 shadow-xl text-left">
            <div className="border-b border-slate-200 pb-3.5 mb-4 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-pharma-cobalt">Exhibitor Stall Booking</span>
                <span className="text-slate-500 tabular-nums">
                  Est. Base: ₹{estBase.toLocaleString('en-IN')} + GST
                </span>
              </div>
              <h2 className="text-xl font-bold text-pharma-navy font-heading">
                Request Floor Plan &amp; Quote
              </h2>
            </div>

            {heroSubmitted ? (
              <div className="py-6 space-y-4 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="text-lg font-bold text-pharma-navy font-heading">
                  Stall Request Received
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Thank you, <strong>{formData.firstName}</strong> ({formData.company}). Orbit
                  Exhibitions will contact you at <strong>{formData.email}</strong> with floor plan
                  options for{' '}
                  <strong>
                    {formData.stallSize} sqm ({formData.stallType})
                  </strong>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setHeroSubmitted(false)}
                  className="h-9 px-4 bg-pharma-navy text-white text-xs font-semibold rounded-sm"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleHeroSubmit} className="space-y-3">
                {errors.length > 0 && (
                  <div className="p-2.5 bg-red-50 border-l-2 border-pharma-crimson text-xs text-red-900 space-y-1">
                    {errors.map((err) => (
                      <p key={err} className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 text-pharma-crimson" />
                        <span>{err}</span>
                      </p>
                    ))}
                  </div>
                )}

                {submitError && (
                  <div className="p-2.5 bg-amber-50 border-l-2 border-amber-600 text-xs text-amber-950">
                    {submitError}
                  </div>
                )}

                <div className="p-3 bg-pharma-ice border border-slate-200 rounded-sm space-y-2">
                  <label className="block text-xs font-semibold text-pharma-navy">
                    Required Stall Area (sqm) *
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {STALL_RATES.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFormData({ ...formData, stallSize: String(sz) })}
                        className={`py-1.5 text-xs font-semibold border rounded-sm transition-colors tabular-nums ${
                          formData.stallSize === String(sz)
                            ? 'bg-pharma-navy text-white border-pharma-navy'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    {(['Shell Space', 'Bare Space'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFormData({ ...formData, stallType: t })}
                        className={`py-1.5 text-xs font-semibold border rounded-sm transition-colors ${
                          formData.stallType === t
                            ? 'bg-pharma-cobalt text-white border-pharma-cobalt'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First Name *"
                    aria-label="First Name"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  />
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Last Name *"
                    aria-label="Last Name"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company Name *"
                  aria-label="Company Name"
                  className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Work Email *"
                    aria-label="Work Email"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="City"
                    aria-label="City"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  />
                  <select
                    value={formData.heardFrom}
                    onChange={(e) => setFormData({ ...formData, heardFrom: e.target.value })}
                    aria-label="How did you hear about us?"
                    className="w-full h-9 px-3 bg-white border border-slate-300 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-pharma-navy"
                  >
                    <option value="">How did you hear about us?</option>
                    {HEARD_ABOUT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm rounded-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Exhibitor Stall Request'}</span>
                  {!isSubmitting && <ArrowUpRight className="w-4 h-4" />}
                </button>
                <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-pharma-cobalt" />
                  <span>{EVENT_DETAILS.organizer} &middot; {EVENT_DETAILS.dates}</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. WHY EXHIBIT */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Exhibitor Advantages</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Why Exhibit at Pharmac South 2027?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
              {EXHIBITOR_BENEFITS.map((b, idx) => {
                const isActive = activeBenefit === idx;
                return (
                  <button
                    key={b.num}
                    type="button"
                    onClick={() => setActiveBenefit(idx)}
                    className={`w-full text-left py-5 px-4 transition-colors border-l-2 ${
                      isActive
                        ? 'border-pharma-crimson bg-pharma-warm/60'
                        : 'border-transparent bg-white hover:bg-slate-50'
                    }`}
                  >
                    <h3
                      className={`text-base font-bold font-heading ${
                        isActive ? 'text-pharma-navy' : 'text-slate-800'
                      }`}
                    >
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {b.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 rounded-sm">
                <img
                  src={BENEFIT_VISUALS[activeBenefit] || '/assets/images/7-1.webp'}
                  alt={EXHIBITOR_BENEFITS[activeBenefit].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-pharma-navy font-heading">
                  {EXHIBITOR_BENEFITS[activeBenefit].title}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {EXHIBITOR_BENEFITS[activeBenefit].points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-pharma-cobalt shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STALL RATES & CALCULATOR */}
      <section
        id="tariff-calculator"
        className="section-pad bg-pharma-warm border-b border-slate-200 scroll-mt-24"
      >
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Stall Options &amp; Tariffs</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Shell Space vs. Bare Space Pricing
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-sm p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
                  <h3 className="text-lg font-bold text-pharma-navy font-heading">
                    Shell Space (Built-Up)
                  </h3>
                  <span className="text-xl font-bold text-pharma-cobalt font-heading tabular-nums">
                    ₹{STALL_RATES.shellPerSqm.toLocaleString('en-IN')} / sqm
                  </span>
                </div>
                <p className="text-xs text-slate-500">+ 18% GST Extra &middot; Minimum 9 sqm</p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {STALL_RATES.builtUpInclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-pharma-cobalt shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal('exhibitor', { stallSize: '9', stallType: 'Shell Space' })
                }
                className="w-full h-11 bg-pharma-navy hover:bg-pharma-deep text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors"
              >
                Book Shell Space
              </button>
            </div>

            <div className="bg-pharma-navy text-white rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
                  <h3 className="text-lg font-bold font-heading">Bare Space (Raw)</h3>
                  <span className="text-xl font-bold text-amber-300 font-heading tabular-nums">
                    ₹{STALL_RATES.barePerSqm.toLocaleString('en-IN')} / sqm
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  + 18% GST Extra &middot; Ideal for custom machinery &amp; island pavilions
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Open raw floor space for custom booth fabrication</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Suitable for heavy pharma machinery &amp; cleanroom rigs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Additional power, water &amp; compressed air ordered on demand</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal('exhibitor', { stallSize: '18', stallType: 'Bare Space' })
                }
                className="w-full h-11 bg-white text-pharma-navy hover:bg-slate-100 text-xs sm:text-sm font-semibold rounded-sm transition-colors"
              >
                Book Bare Space
              </button>
            </div>
          </div>

          <StallCalculator
            onSelectStall={(size, type) =>
              onOpenModal('exhibitor', { stallSize: size, stallType: type })
            }
          />

          <div className="bg-white rounded-sm p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-pharma-cobalt shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-pharma-navy">
                  MSME Exhibitors: PMS Scheme Reimbursement Eligible
                </h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Eligible domestic MSMEs have qualified for up to 80%–100% stall rental
                  reimbursement under the Ministry of MSME PMS Scheme (subject to official norms).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="h-9 px-4 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm shrink-0 transition-colors"
            >
              Inquire About MSME Stall
            </button>
          </div>
        </div>
      </section>

      {/* 4. EXHIBITOR PROFILE */}
      <section id="exhibitor-profile" className="section-pad bg-white scroll-mt-24">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Exhibitor Profile</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Who Exhibits at Pharmac South?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 border-t border-slate-200 pt-8">
            {EXHIBITOR_PROFILE_CATEGORIES.map((cat) => (
              <div key={cat.title} className="space-y-4">
                <h3 className="text-base font-bold text-pharma-navy font-heading">{cat.title}</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-pharma-cobalt shrink-0 mt-2"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={FAQS}
        onOpenModal={onOpenModal}
        title="Exhibitor Frequently Asked Questions"
      />
    </div>
  );
};

export default ExhibitorPage;
