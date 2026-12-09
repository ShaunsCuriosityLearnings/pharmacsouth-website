import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, QrCode, ArrowUpRight, Share2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { VERIFIED_EXHIBITORS_FOR_INVITES, EVENT_DETAILS } from '../data/pharmacData';
import { buildTrackingUrl } from '../utils/attribution';

const InviteGeneratorPage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState(
    VERIFIED_EXHIBITORS_FOR_INVITES[0]?.slug || 'akums'
  );
  const [customCompany, setCustomCompany] = useState('');
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const selectedExhibitor = VERIFIED_EXHIBITORS_FOR_INVITES.find((e) => e.slug === selectedSlug);
  const slugToUse = customCompany.trim()
    ? customCompany
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    : selectedSlug;

  const activeHostName = customCompany.trim() || selectedExhibitor?.name || 'Official Exhibitor';

  const baseOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://pharmacsouth.com';
  const generatedLink = buildTrackingUrl({
    source: slugToUse,
    medium: 'exhibitor_invite',
    campaign: 'pharmacsouth2027',
    baseUrl: `${baseOrigin}/visit/${slugToUse}`,
  });

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(generatedLink, {
      width: 240,
      margin: 2,
      color: { dark: '#0B1F3A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [generatedLink]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${activeHostName} cordially invites you to PHARMAC SOUTH 2027 (${EVENT_DETAILS.dates} at ${EVENT_DETAILS.venue}). Claim your complimentary VIP Trade Visitor Pass here: ${generatedLink}`
  )}`;

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Exhibitor Visitor Invite Generator | PHARMAC SOUTH 2027"
        description="Generate personalized visitor registration links and scannable QR codes for your clients and pharma buyer network at PHARMAC SOUTH 2027."
        canonical="https://pharmacsouth.com/invitegenerator"
      />

      <section className="bg-pharma-navy text-white py-14 sm:py-18 border-b border-white/10">
        <div className="editorial-container space-y-3 text-left">
          <p className="editorial-kicker-light">Exhibitor Marketing Toolkit</p>
          <h1 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight">
            Personalized Visitor Invitation Generator
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Generate a tracked invitation link and scannable QR code to invite your customers and
            procurement contacts to {EVENT_DETAILS.brandName} ({EVENT_DETAILS.dates}).
          </p>
        </div>
      </section>

      <section className="bg-pharma-warm section-pad">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-6">
            <div>
              <label
                htmlFor="listed-exhibitor-select"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
              >
                Select Listed Exhibitor / Partner
              </label>
              <select
                id="listed-exhibitor-select"
                value={selectedSlug}
                onChange={(e) => {
                  setSelectedSlug(e.target.value);
                  setCustomCompany('');
                }}
                className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
              >
                {VERIFIED_EXHIBITORS_FOR_INVITES.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>
                    {ex.name} — {ex.sector}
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
              <label
                htmlFor="custom-company-input"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
              >
                Custom Exhibitor Company Name
              </label>
              <input
                id="custom-company-input"
                type="text"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                placeholder="e.g. MedTech Cleanroom Systems Pvt Ltd"
                className="w-full h-11 px-3.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-pharma-navy"
              />
            </div>

            <div className="bg-pharma-ice border border-slate-200 rounded-sm p-5 space-y-3">
              <p className="text-xs font-semibold text-pharma-navy">Generated Invitation URL</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  aria-label="Generated Invitation URL"
                  className="w-full h-10 px-3 text-xs bg-white border border-slate-300 rounded-sm text-slate-800"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="h-10 px-4 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
                <a
                  href={`/visit/${slugToUse}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-pharma-cobalt hover:text-pharma-navy"
                >
                  <span>Preview Invitation Landing Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-sm inline-flex items-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-sm p-7 sm:p-8 flex flex-col items-center text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pharma-cobalt">
              <QrCode className="w-4 h-4" />
              <span>Scannable Invitation QR</span>
            </div>

            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt={`QR Invitation for ${activeHostName}`}
                className="w-52 h-52 border border-slate-200 p-2 rounded-sm bg-white"
              />
            )}

            <div className="space-y-1">
              <p className="text-base font-bold text-pharma-navy font-heading">{activeHostName}</p>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Share this QR code on email signatures, LinkedIn posts, or WhatsApp buyer
                broadcasts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InviteGeneratorPage;
