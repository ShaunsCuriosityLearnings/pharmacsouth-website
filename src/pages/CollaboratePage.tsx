import React from 'react';
import { Check, Minus, PhoneCall, Mail, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import {
  EVENT_DETAILS,
  SPONSORSHIP_TIERS,
  ADDON_SPONSORSHIPS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface CollaboratePageProps {
  onOpenModal: (tab: ModalTab, prefill?: { sponsorshipPackage?: string }) => void;
}

const CollaboratePage: React.FC<CollaboratePageProps> = ({ onOpenModal }) => {
  return (
    <div className="bg-white text-slate-900">
      <SEO
        title="Collaborate & Sponsorship Opportunities | PHARMAC SOUTH 2027"
        description="Explore Gold, Silver, and Brand Advertising sponsorship packages for Pharmac South 2027 (09 – 10 July 2027) at Chennai Trade Centre."
        canonical="https://pharmacsouth.com/collaborate"
      />

      {/* 1. EDITORIAL HEADER */}
      <section className="bg-pharma-navy text-white py-14 sm:py-20 border-b border-white/10">
        <div className="editorial-container space-y-4 text-left">
          <p className="editorial-kicker-light">
            Collaborate &amp; Sponsor &middot; {EVENT_DETAILS.dates}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-heading max-w-3xl leading-[1.12]">
            Sponsorship &amp; Brand Visibility Packages
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Position your organization before 10,000+ pharmaceutical, nutraceutical, and CDMO
            decision-makers at {EVENT_DETAILS.venue}.
          </p>
        </div>
      </section>

      {/* 2. PRINCIPAL TIERS (Gold vs Silver) */}
      <section className="section-pad bg-pharma-warm border-b border-slate-200">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Principal Packages</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Gold &amp; Silver Sponsorships
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SPONSORSHIP_TIERS.map((tier) => {
              const isGold = tier.id === 'gold';
              return (
                <div
                  key={tier.id}
                  className={`rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8 ${
                    isGold
                      ? 'bg-pharma-navy text-white'
                      : 'bg-white text-pharma-navy border border-slate-200'
                  }`}
                >
                  <div className="space-y-5">
                    <div
                      className={`flex items-baseline justify-between border-b pb-4 ${
                        isGold ? 'border-white/15' : 'border-slate-200'
                      }`}
                    >
                      <h3 className="text-xl font-bold font-heading">{tier.name}</h3>
                      <span
                        className={`text-xs font-semibold ${
                          isGold ? 'text-amber-300' : 'text-pharma-cobalt'
                        }`}
                      >
                        {tier.marketingVisibility} Visibility
                      </span>
                    </div>

                    <div>
                      <p className="text-3xl font-bold font-heading tabular-nums">
                        {tier.priceDisplay}
                      </p>
                      <p className={`text-xs mt-1 ${isGold ? 'text-slate-300' : 'text-slate-500'}`}>
                        {tier.gstNote} &middot; Artwork provided by sponsor
                      </p>
                    </div>

                    <dl
                      className={`divide-y border-y text-xs sm:text-sm ${
                        isGold
                          ? 'divide-white/10 border-white/15'
                          : 'divide-slate-200 border-slate-200'
                      }`}
                    >
                      <div className="py-3 flex justify-between gap-4">
                        <dt className={isGold ? 'text-slate-300' : 'text-slate-500'}>Stall Size</dt>
                        <dd className="font-semibold text-right">{tier.stallSize}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className={isGold ? 'text-slate-300' : 'text-slate-500'}>
                          Show Directory Ad
                        </dt>
                        <dd className="font-semibold text-right">{tier.directoryAd}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className={isGold ? 'text-slate-300' : 'text-slate-500'}>
                          Promotional &amp; On-Site Logo
                        </dt>
                        <dd className="font-semibold inline-flex items-center gap-1.5">
                          <Check
                            className={`w-4 h-4 ${
                              isGold ? 'text-amber-300' : 'text-pharma-cobalt'
                            }`}
                          />
                          <span>Included</span>
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className={isGold ? 'text-slate-300' : 'text-slate-500'}>Website</dt>
                        <dd className="font-semibold text-right">{tier.websiteRecognition}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className={isGold ? 'text-slate-300' : 'text-slate-500'}>
                          Email Campaigns
                        </dt>
                        <dd className="font-semibold inline-flex items-center gap-1.5 text-right">
                          {tier.emailPromotions !== 'Not included' ? (
                            <Check
                              className={`w-4 h-4 ${
                                isGold ? 'text-amber-300' : 'text-pharma-cobalt'
                              }`}
                            />
                          ) : (
                            <Minus className="w-4 h-4 text-slate-400" />
                          )}
                          <span>{tier.emailPromotions}</span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal('sponsorship', { sponsorshipPackage: tier.name })}
                    className={`w-full h-11 rounded-sm font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 ${
                      isGold
                        ? 'bg-pharma-crimson hover:bg-pharma-crimson-dark text-white'
                        : 'bg-pharma-navy hover:bg-pharma-deep text-white'
                    }`}
                  >
                    <span>Enquire for {tier.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CLEAN ON-SITE BRAND ADVERTISING LIST (Replacing 8 Repetitive Cards) */}
      <section className="section-pad bg-white">
        <div className="editorial-container space-y-10 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="editorial-kicker">On-Site Brand Advertising</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
                Targeted Add-On Sponsorships
              </h2>
            </div>
            <p className="text-xs text-slate-500">All add-on opportunities attract 18% GST extra.</p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {ADDON_SPONSORSHIPS.map((addon) => (
              <div
                key={addon.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-4 space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-pharma-navy font-heading">
                    {addon.title}
                  </h3>
                  <p className="text-xs text-slate-500">Best for: {addon.bestFor}</p>
                </div>

                <ul className="lg:col-span-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {addon.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-pharma-cobalt shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="lg:col-span-3 flex sm:flex-row lg:flex-col xl:flex-row items-center lg:items-end xl:items-center justify-between lg:justify-end gap-4">
                  <span className="text-lg font-bold text-pharma-navy font-heading tabular-nums">
                    {addon.priceDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal('sponsorship', { sponsorshipPackage: addon.title })
                    }
                    className="h-9 px-4 border border-slate-300 hover:border-pharma-navy hover:bg-pharma-navy hover:text-white text-pharma-navy text-xs font-semibold rounded-sm transition-colors shrink-0"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Bespoke Sponsorship Strip */}
          <div className="bg-pharma-ice rounded-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-pharma-navy font-heading">
                Need a Custom Sponsorship Package?
              </h3>
              <p className="text-sm text-slate-600">
                Speak directly with Orbit Exhibitions to tailor deliverables and branding.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0 text-xs">
              <a
                href={`mailto:${EVENT_DETAILS.email}`}
                className="h-10 px-4 bg-white border border-slate-300 hover:border-pharma-navy font-semibold text-pharma-navy rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-pharma-cobalt" />
                <span>{EVENT_DETAILS.email}</span>
              </a>
              <a
                href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                className="h-10 px-4 bg-pharma-navy hover:bg-pharma-deep text-white font-semibold rounded-sm inline-flex items-center gap-2 transition-colors tabular-nums"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
                <span>{EVENT_DETAILS.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollaboratePage;
