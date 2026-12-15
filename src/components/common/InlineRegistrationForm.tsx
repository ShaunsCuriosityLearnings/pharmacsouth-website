import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  MapPin,
  Share2,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../../services/leadService';
import { validateRegistrationFields } from '../../utils/validation';
import { EVENT_DETAILS, SPONSORSHIP_TIERS, STALL_RATES } from '../../data/pharmacData';

interface InlineRegistrationFormProps {
  formType?: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact';
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  defaultStallSize?: string;
  allowSwitch?: boolean;
  compact?: boolean;
  splitLayout?: boolean;
}

const InlineRegistrationForm: React.FC<InlineRegistrationFormProps> = ({
  formType = 'visitor',
  title,
  subtitle,
  submitLabel,
  defaultStallSize = '9',
  allowSwitch = true,
  splitLayout = false,
}) => {
  const [category, setCategory] = useState<'visitor' | 'exhibitor' | 'sponsorship' | 'contact'>(
    formType
  );

  useEffect(() => {
    setCategory(formType);
    setSubmitted(false);
    setErrors([]);
    setSubmitError(null);
  }, [formType]);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [city, setCity] = useState('');
  const [stallSize, setStallSize] = useState(defaultStallSize);
  const [stallType, setStallType] = useState<'Shell Space' | 'Bare Space'>('Shell Space');
  const [sponsorshipPackage, setSponsorshipPackage] = useState(
    SPONSORSHIP_TIERS[0]?.name || 'Gold Sponsorship'
  );
  const [sponsorshipInterest, setSponsorshipInterest] = useState('');
  const [heardFrom, setHeardFrom] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSubmitError(null);

    const validationMap = validateRegistrationFields({
      firstName,
      lastName,
      mobile,
      email,
      company,
      requireCompany: category !== 'contact',
    });
    const validationErrors = Object.values(validationMap);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitLead({
      formType: category,
      source: `Inline Form (${category.toUpperCase()})`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      designation: designation.trim() || undefined,
      city: city.trim() || undefined,
      stallSize: category === 'exhibitor' ? `${stallSize} sqm` : undefined,
      stallType: category === 'exhibitor' ? stallType : undefined,
      sponsorshipPackage:
        category === 'sponsorship'
          ? sponsorshipPackage
          : category === 'exhibitor' && sponsorshipInterest
            ? sponsorshipInterest
            : undefined,
      heardFrom: heardFrom || undefined,
      message: message.trim() || undefined,
    });
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
          `Unable to submit right now. Please contact ${EVENT_DETAILS.email}.`
      );
    }
  };

  const isVisitor = category === 'visitor';
  const isExhibitor = category === 'exhibitor';
  const isSponsorship = category === 'sponsorship';

  const resolvedTitle =
    title ||
    (isVisitor
      ? 'Trade Visitor Pre-Registration'
      : isExhibitor
      ? 'Exhibitor Stall Space Enquiry'
      : isSponsorship
      ? 'Sponsorship & Brand Visibility Enquiry'
      : 'Contact Pharmac South Secretariat');

  const resolvedSubtitle =
    subtitle ||
    (isVisitor
      ? `Register for your complimentary fast-track trade badge (${EVENT_DETAILS.dates}, Chennai Trade Centre).`
      : isExhibitor
      ? 'Select your preferred footprint in Hall 3 and request floor plan options.'
      : isSponsorship
      ? 'Request Gold, Silver, and On-Site Branding deliverables.'
      : 'Send your enquiry directly to the Orbit Exhibitions & IDMA coordination desk.');

  const inputClass =
    'w-full h-11 px-3.5 text-sm bg-pharma-ice border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-pharma-teal transition-colors';

  const cardBody = (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(11,31,58,0.12)] text-slate-900 text-left">
      {!splitLayout && (
        <div className="border-b border-slate-200 pb-4 mb-6 space-y-1">
          <p className="editorial-kicker">
            {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading pt-0.5">
            {resolvedTitle}
          </h3>
          <p className="text-sm text-slate-600">{resolvedSubtitle}</p>
        </div>
      )}

      {allowSwitch && !submitted && category !== 'contact' && (
        <div className="flex border-b border-slate-200 mb-6 gap-4">
          {[
            { id: 'visitor' as const, label: 'Visitor Pass' },
            { id: 'exhibitor' as const, label: 'Exhibitor Stall' },
            { id: 'sponsorship' as const, label: 'Sponsorship' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`pb-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                category === tab.id
                  ? 'border-pharma-crimson text-pharma-navy'
                  : 'border-transparent text-slate-500 hover:text-pharma-navy'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {submitted ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-lg font-bold text-pharma-navy font-heading">
                Thank you, {firstName}
              </h4>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Your {category} submission for <strong>{EVENT_DETAILS.brandName}</strong> (
                {EVENT_DETAILS.dates}) has been recorded. Our secretariat will respond to{' '}
                <strong className="text-slate-900">{email}</strong>.
              </p>
            </div>
          </div>

          <div className="p-4 bg-pharma-ice border border-slate-200 rounded-sm text-xs space-y-1.5">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Dates</span>
              <span className="font-semibold text-pharma-navy">{EVENT_DETAILS.dates}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Venue</span>
              <span className="font-medium text-slate-800 text-right">{EVENT_DETAILS.venue}</span>
            </div>
            <div className="flex justify-between gap-2 pt-1">
              <span className="text-slate-500">Location</span>
              <a
                href={EVENT_DETAILS.venueMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pharma-cobalt hover:underline inline-flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5" /> View Map <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                'Pharmac South 2027 — Pharma, Nutra & CDMO Exhibition'
              )}&dates=20270709T043000Z/20270710T123000Z&details=${encodeURIComponent(
                'Pharmac South 2027 at Hall 3, Chennai Trade Centre. https://pharmacsouth.com'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3 text-xs font-semibold bg-white hover:bg-slate-50 text-pharma-navy border border-slate-300 rounded-sm flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-pharma-cobalt" />
              <span>Save Event Reminder</span>
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Hi! I just registered for Pharmac South 2027 (09–10 July 2027, Chennai Trade Centre). Register here: https://pharmacsouth.com/for-visitors`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3 text-xs font-semibold bg-pharma-cobalt hover:bg-pharma-cobalt-light text-white rounded-sm flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Invite Colleagues</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFirstName('');
              setLastName('');
              setMobile('');
              setEmail('');
              setCompany('');
              setMessage('');
            }}
            className="text-xs font-semibold text-pharma-navy hover:text-pharma-crimson underline underline-offset-4"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.length > 0 && (
            <div className="p-3 bg-red-50 border-l-2 border-pharma-crimson text-xs text-red-900 space-y-1">
              {errors.map((err) => (
                <p key={err} className="flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 text-pharma-crimson" />
                  <span>{err}</span>
                </p>
              ))}
            </div>
          )}

          {submitError && (
            <div className="p-3 bg-amber-50 border-l-2 border-amber-600 text-xs text-amber-950 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <span>{submitError}</span>
            </div>
          )}

          {isExhibitor && (
            <div className="p-4 bg-pharma-ice/80 border border-slate-200/80 rounded-xl space-y-3">
              <div>
                <label className="block text-xs font-semibold text-pharma-navy mb-1.5">
                  Required Stall Area (sqm) *
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {STALL_RATES.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setStallSize(String(sz))}
                      className={`py-2 text-xs font-semibold border rounded-lg transition-colors tabular-nums ${
                        stallSize === String(sz)
                          ? 'bg-pharma-navy text-white border-pharma-navy'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-pharma-navy'
                      }`}
                    >
                      {sz} sqm
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-pharma-navy mb-1.5">
                  Space Configuration
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Shell Space', 'Bare Space'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setStallType(t)}
                      className={`py-2 px-2 text-xs font-semibold border rounded-lg transition-colors ${
                        stallType === t
                          ? 'bg-pharma-teal text-white border-pharma-teal'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-pharma-navy mb-1.5">
                  Sponsorship Interest (Optional)
                </label>
                <select
                  value={sponsorshipInterest}
                  onChange={(e) => setSponsorshipInterest(e.target.value)}
                  className="w-full h-10 px-3 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-pharma-teal"
                >
                  <option value="">Stall Space Only</option>
                  {SPONSORSHIP_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.name}>
                      {tier.name}
                    </option>
                  ))}
                  <option value="On-Site & Conference Branding">
                    On-Site &amp; Conference Branding (Lanyards / Gates / Bags)
                  </option>
                </select>
              </div>
            </div>
          )}

          {isSponsorship && (
            <div className="p-4 bg-pharma-ice/80 border border-slate-200/80 rounded-xl">
              <label className="block text-xs font-semibold text-pharma-navy mb-1.5">
                Sponsorship Package *
              </label>
              <select
                value={sponsorshipPackage}
                onChange={(e) => setSponsorshipPackage(e.target.value)}
                className="w-full h-11 px-3.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-pharma-teal"
              >
                {SPONSORSHIP_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.name}>
                    {tier.name}
                  </option>
                ))}
                <option value="Add-On Brand Advertising">
                  Add-On Brand Advertising (Lanyard / Gate / Bags)
                </option>
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                First Name <span className="text-pharma-crimson">*</span>
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Last Name <span className="text-pharma-crimson">*</span>
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Company / Organization{' '}
                {category !== 'contact' && <span className="text-pharma-crimson">*</span>}
              </label>
              <input
                type="text"
                required={category !== 'contact'}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="e.g. Managing Director / QA Head"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Work Email <span className="text-pharma-crimson">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number <span className="text-pharma-crimson">*</span>
              </label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Chennai / Hyderabad"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                How did you hear about us?
              </label>
              <select
                value={heardFrom}
                onChange={(e) => setHeardFrom(e.target.value)}
                className={inputClass}
              >
                <option value="">Select source</option>
                {HEARD_ABOUT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {category === 'contact' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can our secretariat assist you?"
                className="w-full p-3.5 text-sm bg-pharma-ice border border-slate-200/90 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-pharma-cobalt transition-colors"
              />
            </div>
          )}

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-pharma-cobalt shrink-0" />
              <span>{EVENT_DETAILS.organizer}</span>
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="pl-2 pr-5 py-2 rounded-full bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-3 shadow-sm transition-colors disabled:opacity-70"
            >
              <span className="w-7 h-7 rounded-full bg-white text-pharma-crimson flex items-center justify-center shrink-0">
                {submitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" />
                )}
              </span>
              <span>
                {submitting
                  ? 'Submitting...'
                  : submitLabel ||
                    (isVisitor
                      ? 'Confirm Visitor Pass'
                      : isExhibitor
                      ? 'Submit Stall Enquiry'
                      : isSponsorship
                      ? 'Request Sponsorship Deck'
                      : 'Send Enquiry')}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );

  if (!splitLayout) {
    return cardBody;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center text-left">
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <span className="editorial-kicker">
            {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-pharma-navy font-heading leading-[1.12]">
            {resolvedTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
            {resolvedSubtitle}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <a
            href={`mailto:${EVENT_DETAILS.email}`}
            className="flex items-center gap-3.5 group"
          >
            <span className="w-10 h-10 rounded-xl bg-pharma-teal text-white flex items-center justify-center shrink-0 shadow-sm">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs text-slate-500">E-mail</p>
              <p className="text-sm font-semibold text-pharma-navy group-hover:text-pharma-teal transition-colors">
                {EVENT_DETAILS.email}
              </p>
            </div>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">{cardBody}</div>
    </div>
  );
};

export default InlineRegistrationForm;
