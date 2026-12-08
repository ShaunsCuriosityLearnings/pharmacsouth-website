import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../../services/leadService';
import { validateRegistrationFields } from '../../utils/validation';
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

  if (!isOpen) return null;

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'exhibitor', label: 'Book Exhibition Stall' },
    { id: 'visitor', label: 'Visitor Pass' },
    { id: 'sponsorship', label: 'Sponsorship' },
    { id: 'contact', label: 'General Enquiry' },
  ];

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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className="bg-white rounded-md shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-pharma-navy text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              {EVENT_DETAILS.editionLabel} &middot; {EVENT_DETAILS.dates}
            </p>
            <h2 id="modal-heading" className="text-xl font-bold mt-1">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-pharma-ice border-b border-slate-200 px-6 flex overflow-x-auto gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-pharma-teal text-pharma-navy'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 max-h-[72vh] overflow-y-auto">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-pharma-navy">
                Enquiry Received — {EVENT_DETAILS.brandName}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, {firstName}. Our exhibitions team at {EVENT_DETAILS.organizer} has
                logged your {activeTab} submission and will follow up at{' '}
                <strong className="text-slate-900">{email}</strong>.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 bg-pharma-navy text-white text-sm font-semibold rounded hover:bg-slate-800 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.length > 0 && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded text-xs text-red-800 space-y-1">
                  {errors.map((err) => (
                    <p key={err} className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{err}</span>
                    </p>
                  ))}
                </div>
              )}

              {submitError && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <div>
                    <p className="font-semibold">Submission Error</p>
                    <p className="mt-0.5">{submitError}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXXXXXXX"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company / Organization {activeTab !== 'contact' ? '*' : ''}
                  </label>
                  <input
                    type="text"
                    required={activeTab !== 'contact'}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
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
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
              </div>

              {activeTab === 'exhibitor' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-pharma-ice border border-slate-200 rounded">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Stall Size (sqm)
                    </label>
                    <select
                      value={stallSize}
                      onChange={(e) => setStallSize(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                    >
                      {STALL_RATES.sizes.map((size) => (
                        <option key={size} value={String(size)}>
                          {size} sqm
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Space Configuration
                    </label>
                    <select
                      value={stallType}
                      onChange={(e) =>
                        setStallType(e.target.value as 'Shell Space' | 'Bare Space')
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                    >
                      <option value="Shell Space">
                        Shell Space (Built-Up) — ₹11,500/sqm
                      </option>
                      <option value="Bare Space">Bare Space (Raw) — ₹11,000/sqm</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'sponsorship' && (
                <div className="p-4 bg-pharma-ice border border-slate-200 rounded">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sponsorship Tier of Interest
                  </label>
                  <select
                    value={sponsorshipPackage}
                    onChange={(e) => setSponsorshipPackage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  >
                    {SPONSORSHIP_TIERS.map((tier) => (
                      <option key={tier.name} value={tier.name}>
                        {tier.name} ({tier.priceDisplay})
                      </option>
                    ))}
                    <option value="Add-On Branding Opportunity">Add-On Branding Opportunity</option>
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    How did you hear about PHARMAC SOUTH?
                  </label>
                  <select
                    value={heardFrom}
                    onChange={(e) => setHeardFrom(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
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
                  placeholder="Optional details on machinery, formulation services, or visitor badge needs..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
                <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-pharma-teal shrink-0" />
                  <span>Direct B2B enquiry to Orbit Exhibitions Pvt. Ltd.</span>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded disabled:opacity-60 transition-colors"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {submitting ? 'Submitting...' : 'Submit Registration'}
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
