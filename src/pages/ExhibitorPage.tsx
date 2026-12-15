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
  Target,
  Handshake,
  Cpu,
  Megaphone,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import FaqAccordion from '../components/common/FaqAccordion';
import { ExhibitorLogoMarquee } from '../components/common/ExhibitorLogoMarquee';
import { ExhibitorPavilionShowcase } from '../components/common/ExhibitorPavilionShowcase';
import { TrackRecordAlbums } from '../components/common/TrackRecordAlbums';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../services/leadService';
import { validateRegistrationFields } from '../utils/validation';
import {
  EVENT_DETAILS,
  STALL_RATES,
  EXHIBITOR_BENEFITS,
  SPONSORSHIP_TIERS,
  ADDON_SPONSORSHIPS,
  FAQS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface ExhibitorPageProps {
  onOpenModal: (
    tab: ModalTab,
    prefill?: { stallSize?: string; stallType?: string; sponsorshipPackage?: string }
  ) => void;
}

const BENEFIT_VISUALS = [
  '/assets/images/7-1.webp',
  '/assets/images/4-1.webp',
  '/assets/images/pavilion-02.jpg',
  '/assets/images/1-1.webp',
];

const BENEFIT_ICONS = [Target, Handshake, Cpu, Megaphone];

const ExhibitorPage: React.FC<ExhibitorPageProps> = ({ onOpenModal }) => {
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
    sponsorshipInterest: '',
  });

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
      sponsorshipPackage: formData.sponsorshipInterest || undefined,
      heardFrom: formData.heardFrom || undefined,
    });
    setIsSubmitting(false);

    if (result.success) {
      setHeroSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
          `Unable to submit right now. Please contact ${EVENT_DETAILS.email}.`
      );
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen overflow-x-clip">
      <SEO
        title="Book Your Stall & Exhibitor Prospectus | PHARMAC SOUTH 2027"
        description="Exhibit at Pharmac South 2027 (09 – 10 July 2027, Chennai Trade Centre). View Shell & Bare stall pricing, exhibition sectors, and book your stall."
        canonical="https://pharmacsouth.com/for-exhibitors"
      />

      {/* 1. FULL-WIDTH PHOTOGRAPHIC EXHIBITOR HERO WITH STALL BOOKING FORM */}
      <section className="relative w-full bg-pharma-deep text-white overflow-hidden py-10 sm:py-14 lg:py-16">
        <img
          src="/assets/images/7-1.webp"
          alt="Pharmaceutical executives and exhibitors at Pharmac South, Chennai Trade Centre"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/70 to-[#061224]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/92 via-[#061224]/55 to-[#061224]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7-Column Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left pt-2">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              12th Edition &middot; {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold font-heading leading-[1.1] tracking-tight text-white">
              Connect, Collaborate &amp; Grow at Pharmac South 2027
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#exhibitor-booking-form"
                className="h-10 px-5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Book Exhibitor Stall</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={EVENT_DETAILS.pdfs.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 border border-white/30 hover:border-white text-white font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Download Brochure (PDF)</span>
              </a>
            </div>

            <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">4,000+</p>
                <p className="text-xs text-slate-300 mt-1">B2B Visitors</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  12+ Years
                </p>
                <p className="text-xs text-slate-300 mt-1">11 Completed Editions</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">150+</p>
                <p className="text-xs text-slate-300 mt-1">Leading Exhibitors</p>
              </div>
            </div>
          </div>

          {/* Right 5-Column Stall Booking Form */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-2xl text-left">
            <div className="border-b border-slate-200 pb-3.5 mb-4 space-y-1">
              <span className="text-xs font-semibold text-pharma-teal block">
                Exhibitor Stall Booking
              </span>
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

                <div className="p-3.5 bg-pharma-ice/80 border border-slate-200/80 rounded-xl space-y-2">
                  <label className="block text-xs font-semibold text-pharma-navy">
                    Required Stall Area (sqm) *
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {STALL_RATES.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFormData({ ...formData, stallSize: String(sz) })}
                        className={`py-1.5 text-xs font-semibold border rounded-lg transition-colors tabular-nums ${
                          formData.stallSize === String(sz)
                            ? 'bg-pharma-navy text-white border-pharma-navy'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-pharma-navy'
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
                        className={`py-1.5 text-xs font-semibold border rounded-lg transition-colors ${
                          formData.stallType === t
                            ? 'bg-pharma-teal text-white border-pharma-teal'
                            : 'bg-white text-slate-700 border-slate-200'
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
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  />
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Last Name *"
                    aria-label="Last Name"
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company Name *"
                  aria-label="Company Name"
                  className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Work Email *"
                    aria-label="Work Email"
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="City"
                    aria-label="City"
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  />
                  <select
                    value={formData.heardFrom}
                    onChange={(e) => setFormData({ ...formData, heardFrom: e.target.value })}
                    aria-label="How did you hear about us?"
                    className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                  >
                    <option value="">How did you hear about us?</option>
                    {HEARD_ABOUT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <select
                  value={formData.sponsorshipInterest}
                  onChange={(e) =>
                    setFormData({ ...formData, sponsorshipInterest: e.target.value })
                  }
                  aria-label="Sponsorship Interest (Optional)"
                  className="w-full h-10 px-3 bg-pharma-ice border border-slate-200/90 rounded-lg text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors"
                >
                  <option value="">Sponsorship Interest (Optional — Stall Space Only)</option>
                  {SPONSORSHIP_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.name}>
                      {tier.name}
                    </option>
                  ))}
                  <option value="On-Site & Conference Branding">
                    On-Site &amp; Conference Branding (Lanyards / Gates / Bags)
                  </option>
                </select>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 pl-2 pr-5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm rounded-full flex items-center justify-center gap-3 transition-colors disabled:opacity-70 shadow-sm"
                >
                  <span className="w-7 h-7 rounded-full bg-white text-pharma-crimson flex items-center justify-center shrink-0">
                    {isSubmitting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Exhibitor Stall Request'}</span>
                </button>
                <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-pharma-teal" />
                  <span>{EVENT_DETAILS.organizer} &middot; {EVENT_DETAILS.dates}</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. MOVING EXHIBITOR LOGOS */}
      <ExhibitorLogoMarquee
        compact
        bgClassName="bg-white"
        kicker="Participating Brands"
        title="150+ Leading Exhibitors & Ecosystem Partners"
        onOpenExhibitorModal={() => onOpenModal('exhibitor')}
      />

      {/* 3. WHY EXHIBIT AT PHARMAC SOUTH 2027 (Left-Aligned Header + Photo-Backed Frosted Icon Cards) */}
      <section className="section-pad bg-pharma-teal-mist border-b border-pharma-teal-border/60">
        <div className="editorial-container space-y-7 text-left">
          <div className="max-w-2xl space-y-2 text-left">
            <span className="editorial-kicker">Exhibitor Advantages</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight">
              Why Exhibit at Pharmac South 2027?
            </h2>
          </div>

          <div className="mobile-scroll-row sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {EXHIBITOR_BENEFITS.map((b, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <article
                  key={b.num}
                  className="group relative w-[76vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start min-h-[260px] sm:min-h-[350px] rounded-2xl overflow-hidden bg-pharma-deep text-left p-5 sm:p-6 flex flex-col justify-end shadow-sm"
                >
                  <img
                    src={BENEFIT_VISUALS[idx] || '/assets/images/7-1.webp'}
                    alt={b.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/50 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-3">
                    <div
                      className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-heading leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed line-clamp-3">
                      {b.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3B. PREVIOUS EDITIONS TRACK RECORD (Same Design as Homepage) */}
      <TrackRecordAlbums bgClassName="bg-white" compact />

      {/* 4. SHELL SPACE VS. BARE SPACE */}
      <section className="section-pad bg-pharma-ice border-b border-slate-200">
        <div className="editorial-container space-y-7 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Stall Space Options</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Shell Space vs. Bare Space
            </h2>
          </div>

          <div className="mobile-scroll-row sm:grid-cols-2 sm:gap-6">
            <div className="w-[84vw] max-w-[360px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-white rounded-sm p-5 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="text-lg font-bold text-pharma-navy font-heading">
                    Shell Space (Built-Up)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">Minimum 9 sqm &middot; Turnkey fitted booth</p>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {STALL_RATES.builtUpInclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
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
                className="w-full h-11 bg-pharma-teal hover:bg-pharma-teal-dark text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors"
              >
                Book Shell Space
              </button>
            </div>

            <div className="w-[84vw] max-w-[360px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-pharma-teal text-white rounded-sm p-5 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
              <div className="space-y-4">
                <div className="border-b border-white/20 pb-4">
                  <h3 className="text-lg font-bold font-heading">Bare Space (Raw)</h3>
                  <p className="text-xs sm:text-sm text-teal-100 mt-1">
                    Minimum 18 sqm &middot; Ideal for custom machinery &amp; island pavilions
                  </p>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-teal-50">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Only bare space; exhibitors are required to build their own stand</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Suitable for heavy pharma machinery &amp; cleanroom rigs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>Electricity as per requirement with extra cost</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal('exhibitor', { stallSize: '18', stallType: 'Bare Space' })
                }
                className="w-full h-11 bg-white text-pharma-teal hover:bg-teal-50 text-xs sm:text-sm font-semibold rounded-sm transition-colors"
              >
                Book Bare Space
              </button>
            </div>
          </div>

          {/* Sponsorship Opportunities (Replacing MSME Row) */}
          <div className="bg-white rounded-sm p-6 sm:p-7 border border-slate-200 border-l-4 border-l-pharma-teal space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-pharma-teal shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-pharma-teal block">
                    Brand Visibility &amp; Partnerships
                  </span>
                  <h3 className="text-lg font-bold text-pharma-navy font-heading mt-0.5">
                    Sponsorship Opportunities
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    Amplify your brand across the exhibition floor, visitor touchpoints, and the
                    IDMA (TNPKSB) conference room.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('sponsorship')}
                className="h-10 px-5 bg-pharma-teal hover:bg-pharma-teal-dark text-white text-xs font-semibold rounded-sm shrink-0 transition-colors inline-flex items-center gap-1.5"
              >
                <span>Request Sponsorship Deck</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mobile-scroll-row-md md:grid-cols-3 md:gap-4 pt-2 border-t border-slate-200">
              {SPONSORSHIP_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start bg-pharma-teal-mist/70 border border-pharma-teal-border/80 rounded-lg p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-pharma-navy font-heading">{tier.name}</h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      <li>&bull; Stall Footprint: {tier.stallSize}</li>
                      <li>&bull; Directory Ad: {tier.directoryAd}</li>
                      <li>&bull; Recognition: {tier.websiteRecognition}</li>
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal('sponsorship', { sponsorshipPackage: tier.name })
                    }
                    className="text-xs font-semibold text-pharma-teal hover:text-pharma-navy inline-flex items-center gap-1 transition-colors self-start"
                  >
                    <span>Enquire for {tier.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              <div className="w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start bg-pharma-ice border border-slate-200 rounded-lg p-4 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h4 className="text-sm font-bold text-pharma-navy font-heading">
                    On-Site &amp; Conference Add-Ons
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {ADDON_SPONSORSHIPS.slice(0, 4).map((addon) => (
                      <li key={addon.id}>&bull; {addon.title}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('sponsorship')}
                  className="text-xs font-semibold text-pharma-teal hover:text-pharma-navy inline-flex items-center gap-1 transition-colors self-start"
                >
                  <span>View All {ADDON_SPONSORSHIPS.length} Add-Ons</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHO EXHIBITS AT PHARMAC SOUTH (Same Interactive Sector Showcase as Homepage) */}
      <ExhibitorPavilionShowcase bgClassName="bg-white" onOpenExhibitorModal={() => onOpenModal('exhibitor')} />

      {/* 6. EXHIBITOR FAQ */}
      <FaqAccordion
        items={FAQS}
        onOpenModal={onOpenModal}
        title="Exhibitor Frequently Asked Questions"
        bgClassName="bg-pharma-ice"
      />

      {/* 7. EXHIBITOR BOOKING FORM AT THE END OF THE PAGE (Split Layout) */}
      <section
        id="exhibitor-booking-form"
        className="section-pad bg-white border-t border-slate-200 scroll-mt-24"
      >
        <div className="editorial-container">
          <InlineRegistrationForm
            formType="exhibitor"
            allowSwitch={false}
            splitLayout
            title="Request Floor Plan & Exhibitor Quote"
            subtitle="Select your preferred stall area and space type. Orbit Exhibitions will share the live Hall 3 floor plan and space options."
            submitLabel="Submit Exhibitor Stall Request"
          />
        </div>
      </section>
    </div>
  );
};

export default ExhibitorPage;
