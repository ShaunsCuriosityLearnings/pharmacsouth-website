import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { submitLead, HEARD_ABOUT_OPTIONS } from '../../services/leadService';
import { validateRegistrationFields } from '../../utils/validation';
import { EVENT_DETAILS, SPONSORSHIP_TIERS, STALL_RATES } from '../../data/pharmacData';

interface InlineRegistrationFormProps {
  formType: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact';
  title: string;
  subtitle?: string;
  submitLabel?: string;
  defaultStallSize?: string;
}

const InlineRegistrationForm: React.FC<InlineRegistrationFormProps> = ({
  formType,
  title,
  subtitle,
  submitLabel = 'Submit Enquiry',
  defaultStallSize = '9',
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [city, setCity] = useState('');
  const [stallSize, setStallSize] = useState(defaultStallSize);
  const [stallType, setStallType] = useState('Shell Space (Built-Up)');
  const [sponsorshipPackage, setSponsorshipPackage] = useState('Title Sponsor');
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

    const validationErrors = validateRegistrationFields({
      firstName,
      lastName,
      mobile,
      email,
      company,
      requireCompany: formType !== 'contact',
    });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitLead({
      formType,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      designation: designation.trim() || undefined,
      city: city.trim() || undefined,
      stallSize: formType === 'exhibitor' ? `${stallSize} sqm` : undefined,
      stallType: formType === 'exhibitor' ? stallType : undefined,
      sponsorshipPackage: formType === 'sponsorship' ? sponsorshipPackage : undefined,
      heardFrom: heardFrom || undefined,
      message: message.trim() || undefined,
    });
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
        `Unable to submit right now. Please contact ${EVENT_DETAILS.email} or ${EVENT_DETAILS.phone}.`
      );
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
        <h3 className="text-xl font-bold text-pharma-navy">Thank you, {firstName}</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Your {formType} request has been recorded for {EVENT_DETAILS.brandName} ({EVENT_DETAILS.dates}).
          Our secretariat will respond to <strong className="text-slate-900">{email}</strong>.
        </p>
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
          className="text-xs font-semibold text-pharma-teal hover:underline pt-2"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <h3 className="text-xl font-bold text-pharma-navy">{title}</h3>
        {subtitle && <p className="text-sm text-slate-600 mt-1">{subtitle}</p>}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.length > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800 space-y-1">
            {errors.map((err) => (
              <p key={err} className="flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{err}</span>
              </p>
            ))}
          </div>
        )}

        {submitError && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">First Name *</label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name *</label>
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
            <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile *</label>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company / Organization {formType !== 'contact' ? '*' : ''}
            </label>
            <input
              type="text"
              required={formType !== 'contact'}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
            <input
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            />
          </div>
        </div>

        {formType === 'exhibitor' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Stall Area</label>
              <select
                value={stallSize}
                onChange={(e) => setStallSize(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
              >
                {STALL_RATES.sizes.map((s) => (
                  <option key={s} value={String(s)}>
                    {s} sqm
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Space Type</label>
              <select
                value={stallType}
                onChange={(e) => setStallType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
              >
                <option value="Shell Space (Built-Up)">Shell Space (₹11,500/sqm)</option>
                <option value="Bare Space (Raw)">Bare Space (₹11,000/sqm)</option>
              </select>
            </div>
          </div>
        )}

        {formType === 'sponsorship' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Sponsorship Package
            </label>
            <select
              value={sponsorshipPackage}
              onChange={(e) => setSponsorshipPackage(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            >
              {SPONSORSHIP_TIERS.map((tier) => (
                <option key={tier.name} value={tier.name}>
                  {tier.name} — {tier.investment}
                </option>
              ))}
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
              How did you hear about us?
            </label>
            <select
              value={heardFrom}
              onChange={(e) => setHeardFrom(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
            >
              <option value="">Select an option</option>
              {HEARD_ABOUT_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Message / Notes</label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {submitting ? 'Submitting...' : submitLabel}
        </button>
      </form>
    </div>
  );
};

export default InlineRegistrationForm;
