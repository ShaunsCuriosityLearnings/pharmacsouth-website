import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Calendar,
  MapPin,
  Share2,
  ExternalLink,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../../services/leadService';
import { validateRegistrationFields } from '../../utils/validation';
import { getStoredAttribution } from '../../utils/attribution';
import { EVENT_DETAILS, SPONSORSHIP_TIERS, STALL_RATES } from '../../data/pharmacData';

export type ModalTab = 'exhibitor' | 'visitor' | 'sponsorship' | 'contact';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: ModalTab;
  prefill?: {
    stallSize?: string;
    stallType?: string;
    sponsorshipPackage?: string;
  };
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'exhibitor',
  prefill,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [city, setCity] = useState('');
  const [stallSize, setStallSize] = useState(prefill?.stallSize || '9');
  const [stallType, setStallType] = useState<'Shell Space' | 'Bare Space'>(
    prefill?.stallType === 'Bare Space' ? 'Bare Space' : 'Shell Space'
  );
  const [sponsorshipPackage, setSponsorshipPackage] = useState(
    prefill?.sponsorshipPackage || 'Gold Sponsorship'
  );
  const [heardFrom, setHeardFrom] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (prefill?.stallSize) setStallSize(prefill.stallSize);
    if (prefill?.stallType) {
      setStallType(prefill.stallType === 'Bare Space' ? 'Bare Space' : 'Shell Space');
    }
    if (prefill?.sponsorshipPackage) setSponsorshipPackage(prefill.sponsorshipPackage);
  }, [prefill]);

  useEffect(() => {
    if (!isOpen) return;
    setErrors([]);
    setSubmitError(null);
    setSubmitted(false);
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'exhibitor', label: 'Exhibitor Stall' },
    { id: 'visitor', label: 'Visitor Pass' },
    { id: 'sponsorship', label: 'Sponsorship' },
    { id: 'contact', label: 'Secretariat' },
  ];

  const ratePerSqm = stallType === 'Shell Space' ? STALL_RATES.shellPerSqm : STALL_RATES.barePerSqm;
  const estBase = (Number(stallSize) || 9) * ratePerSqm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSubmitError(null);

    const requireCompany = activeTab !== 'contact';
    const validationMap = validateRegistrationFields({
      firstName,
      lastName,
      mobile,
      email,
      company,
      requireCompany,
    });
    const validationErrors = Object.values(validationMap);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitLead({
      formType: activeTab,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      designation: designation.trim() || undefined,
      city: city.trim() || undefined,
      stallSize: activeTab === 'exhibitor' ? `${stallSize} sqm` : undefined,
      stallType: activeTab === 'exhibitor' ? stallType : undefined,
      sponsorshipPackage: activeTab === 'sponsorship' ? sponsorshipPackage : undefined,
      heardFrom: heardFrom || undefined,
      message: message.trim() || undefined,
    });
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
          `Lead submission failed. Please contact ${EVENT_DETAILS.email} or call ${EVENT_DETAILS.phone}.`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-pharma-deep/75 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div
        className="bg-white shadow-2xl border border-slate-300 rounded-sm w-full max-w-2xl overflow-hidden my-6 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-pharma-navy text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-amber-300">
              {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
            </p>
            <h2 id="modal-heading" className="text-xl font-bold font-heading mt-1">
              {activeTab === 'exhibitor'
                ? 'Book Exhibition Stall Space'
                : activeTab === 'visitor'
                ? 'Complimentary Trade Visitor Registration'
                : activeTab === 'sponsorship'
                ? 'Sponsorship & Brand Partnership'
                : 'Contact Pharmac South Secretariat'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!submitted && (
          <div className="bg-pharma-ice border-b border-slate-200 px-6 flex overflow-x-auto gap-2">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                    isSelected
                      ? 'border-pharma-crimson text-pharma-navy'
                      : 'border-transparent text-slate-500 hover:text-pharma-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="p-6 max-h-[72vh] overflow-y-auto">
          {!submitted && getStoredAttribution().invitingExhibitor && (
            <div className="mb-5 px-4 py-3 bg-pharma-ice border-l-2 border-pharma-cobalt text-xs text-pharma-navy flex items-center gap-2.5">
              <Award className="w-4 h-4 text-pharma-cobalt shrink-0" />
              <span>
                VIP Trade Invitation courtesy of{' '}
                <strong>{getStoredAttribution().invitingExhibitor}</strong>
              </span>
            </div>
          )}

          {submitted ? (
            <div className="py-3 space-y-5">
              <div className="flex items-start gap-3.5 pb-4 border-b border-slate-200">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xl font-bold text-pharma-navy font-heading">
                    Thank you, {firstName}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Our secretariat at <strong>{EVENT_DETAILS.organizer}</strong> has logged your{' '}
                    {activeTab} submission and will follow up at{' '}
                    <strong className="text-slate-900">{email}</strong>.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-pharma-ice border border-slate-200 rounded-sm text-xs space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Dates</span>
                  <span className="font-semibold text-pharma-navy">{EVENT_DETAILS.dates}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Timings</span>
                  <span className="font-semibold text-slate-800">{EVENT_DETAILS.timings}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Venue</span>
                  <span className="font-semibold text-slate-800 text-right">
                    {EVENT_DETAILS.venue}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pt-1.5 border-t border-slate-200/80">
                  <span className="text-slate-500">Directions</span>
                  <a
                    href={EVENT_DETAILS.venueMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-pharma-cobalt hover:underline inline-flex items-center gap-1"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Open Venue Map{' '}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    'Pharmac South 2027 — Pharma, Nutra & CDMO Exhibition'
                  )}&dates=20270709T043000Z/20270710T123000Z&details=${encodeURIComponent(
                    'Pharmac South 2027 at Hall 3A & 3B, Chennai Trade Centre. https://pharmacsouth.com'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3 text-xs font-semibold bg-white hover:bg-slate-50 text-pharma-navy border border-slate-300 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-pharma-cobalt" />
                  <span>Add to Google Calendar</span>
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hi! I just registered for Pharmac South 2027 (09–10 July 2027, Chennai Trade Centre). Claim your complimentary trade pass: https://pharmacsouth.com/for-visitors`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3 text-xs font-semibold bg-pharma-cobalt hover:bg-pharma-cobalt-light text-white rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Invite Colleagues (WhatsApp)</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full h-10 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm transition-colors"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.length > 0 && (
                <div className="p-3.5 bg-red-50 border-l-2 border-pharma-crimson text-xs text-red-900 space-y-1">
                  {errors.map((err) => (
                    <p key={err} className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-pharma-crimson" />
                      <span>{err}</span>
                    </p>
                  ))}
                </div>
              )}

              {submitError && (
                <div className="p-3.5 bg-amber-50 border-l-2 border-amber-600 text-xs text-amber-950 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <div>
                    <p className="font-semibold">Submission Notice</p>
                    <p className="mt-0.5 leading-relaxed">{submitError}</p>
                  </div>
                </div>
              )}

              {activeTab === 'exhibitor' && (
                <div className="p-4 bg-pharma-ice border border-slate-200 rounded-sm space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-pharma-navy">Booth Specification</span>
                    <span className="text-pharma-cobalt font-semibold tabular-nums">
                      Est. Base: ₹{estBase.toLocaleString('en-IN')} + 18% GST
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {STALL_RATES.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setStallSize(String(size))}
                        className={`py-2 text-xs font-semibold border rounded-sm transition-colors tabular-nums ${
                          stallSize === String(size)
                            ? 'bg-pharma-navy text-white border-pharma-navy'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
                        }`}
                      >
                        {size} sqm
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Shell Space', 'Bare Space'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setStallType(type)}
                        className={`py-2 px-3 text-xs font-semibold border rounded-sm transition-colors tabular-nums ${
                          stallType === type
                            ? 'bg-pharma-cobalt text-white border-pharma-cobalt'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {type} (₹
                        {(type === 'Shell Space'
                          ? STALL_RATES.shellPerSqm
                          : STALL_RATES.barePerSqm
                        ).toLocaleString('en-IN')}
                        /sqm)
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'sponsorship' && (
                <div className="p-4 bg-pharma-ice border border-slate-200 rounded-sm">
                  <label className="block text-xs font-semibold text-pharma-navy mb-1.5">
                    Sponsorship Package of Interest
                  </label>
                  <select
                    value={sponsorshipPackage}
                    onChange={(e) => setSponsorshipPackage(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  >
                    {SPONSORSHIP_TIERS.map((tier) => (
                      <option key={tier.name} value={tier.name}>
                        {tier.name} ({tier.priceDisplay})
                      </option>
                    ))}
                    <option value="Add-On Branding Opportunity">
                      Add-On On-Site Branding (Lanyards / Gates / Registration / Bags)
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
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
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
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number <span className="text-pharma-crimson">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXXXXXXX"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Email <span className="text-pharma-crimson">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company / Organization{' '}
                    {activeTab !== 'contact' && <span className="text-pharma-crimson">*</span>}
                  </label>
                  <input
                    type="text"
                    required={activeTab !== 'contact'}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Designation / Role
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Plant Head / QA Director"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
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
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    How did you hear about us?
                  </label>
                  <select
                    value={heardFrom}
                    onChange={(e) => setHeardFrom(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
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

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Products / Requirements / Notes
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional details on machinery, CDMO services, or delegate passes..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
                />
              </div>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-pharma-cobalt shrink-0" />
                  <span>Direct B2B enquiry to {EVENT_DETAILS.organizer}</span>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-10 px-6 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {activeTab === 'exhibitor'
                          ? 'Submit Stall Request'
                          : activeTab === 'visitor'
                          ? 'Confirm Visitor Pass'
                          : activeTab === 'sponsorship'
                          ? 'Request Sponsorship Deck'
                          : 'Send to Secretariat'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
