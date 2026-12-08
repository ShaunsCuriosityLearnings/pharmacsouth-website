import React, { useState } from 'react';
import { Copy, Check, QrCode, ExternalLink } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { VERIFIED_EXHIBITORS_FOR_INVITES, EVENT_DETAILS } from '../data/pharmacData';
import { buildTrackingUrl } from '../utils/attribution';

const InviteGeneratorPage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState(
    VERIFIED_EXHIBITORS_FOR_INVITES[0]?.slug || 'akums-drugs'
  );
  const [customCompany, setCustomCompany] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedExhibitor = VERIFIED_EXHIBITORS_FOR_INVITES.find((e) => e.slug === selectedSlug);
  const slugToUse = customCompany.trim()
    ? customCompany
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    : selectedSlug;

  const baseOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://pharmacsouth.com';
  const generatedLink = buildTrackingUrl({
    source: slugToUse,
    medium: 'exhibitor_invite',
    campaign: 'pharmacsouth2027',
    baseUrl: `${baseOrigin}/visit/${slugToUse}`,
  });
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    generatedLink
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      <SEO
        title="Exhibitor Visitor Invite Generator | PHARMAC SOUTH 2027"
        description="Generate personalized visitor registration links and QR codes for your clients and pharma buyer network at PHARMAC SOUTH 2027."
        canonical="https://pharmacsouth.com/invitegenerator"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Exhibitor Marketing Toolkit
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Personalized Visitor Invitation Generator
          </h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Generate a tracked invitation link and scannable QR code to invite your customers and
            procurement contacts to {EVENT_DETAILS.brandName} ({EVENT_DETAILS.dates}).
          </p>
        </div>
      </section>

      <section className="bg-pharma-ice section-pad">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Select Listed Exhibitor / Partner
              </label>
              <select
                value={selectedSlug}
                onChange={(e) => {
                  setSelectedSlug(e.target.value);
                  setCustomCompany('');
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
              >
                {VERIFIED_EXHIBITORS_FOR_INVITES.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>
                    {ex.name} {ex.stall ? `(${ex.stall})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink mx-3 text-xs uppercase text-slate-400 font-semibold">
                Or Enter Company Name
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Custom Exhibitor Company Name
              </label>
              <input
                type="text"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                placeholder="e.g. MedTech Formulations Pvt Ltd"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:border-pharma-teal"
              />
            </div>

            <div className="bg-pharma-ice border border-slate-200 rounded p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-600">Generated Invitation URL</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded text-slate-800 font-mono"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3.5 py-2 bg-pharma-navy hover:bg-slate-800 text-white text-xs font-semibold rounded inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="pt-1">
                <a
                  href={`/visit/${slugToUse}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-pharma-teal hover:underline"
                >
                  Preview Invitation Landing Page
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-pharma-teal">
              <QrCode className="w-4 h-4" />
              Scannable Invitation QR
            </div>
            <img
              src={qrImageUrl}
              alt="Exhibitor Invitation QR Code"
              className="w-52 h-52 border border-slate-200 p-2 rounded bg-white"
            />
            <div className="space-y-1">
              <p className="text-sm font-bold text-pharma-navy">
                {customCompany.trim() || selectedExhibitor?.name}
              </p>
              <p className="text-xs text-slate-500">
                Share this QR code on email signatures, LinkedIn posts, or WhatsApp invites.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InviteGeneratorPage;
