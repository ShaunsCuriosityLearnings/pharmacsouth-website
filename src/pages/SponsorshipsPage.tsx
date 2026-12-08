import React from 'react';
import { Check } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import { SPONSORSHIP_TIERS, ADDON_SPONSORSHIPS, EVENT_DETAILS } from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface SponsorshipsPageProps {
  onOpenModal: (tab: ModalTab, prefill?: { sponsorshipPackage?: string }) => void;
}

const SponsorshipsPage: React.FC<SponsorshipsPageProps> = ({ onOpenModal }) => {
  return (
    <>
      <SEO
        title="Sponsorships & Branding | PHARMAC SOUTH 2027"
        description="Sponsor PHARMAC SOUTH 2027 in Chennai. Compare Gold and Silver sponsorship tiers plus onsite registration, lanyard, and directory branding opportunities."
        canonical="https://pharmacsouth.com/sponsorships"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Brand &amp; Thought Leadership Packages
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl">
            Sponsorship Opportunities
          </h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Position your organization at the center of South India&apos;s pharmaceutical
            manufacturing community across exhibition halls, IDMA conference sessions, and
            digital buyer outreach.
          </p>
        </div>
      </section>

      {/* Main Tiers */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="border border-slate-200 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white"
              >
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-pharma-teal">
                      {tier.stallSize}
                    </span>
                    <h2 className="text-2xl font-bold text-pharma-navy mt-1">{tier.name}</h2>
                    <p className="text-2xl font-extrabold text-pharma-navy mt-2">
                      {tier.priceDisplay}{' '}
                      <span className="text-xs font-normal text-slate-500">{tier.gstNote}</span>
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>Directory Advertisement: {tier.directoryAd}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>Website Recognition: {tier.websiteRecognition}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>Email Promotions: {tier.emailPromotions}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>Marketing Visibility Share: {tier.marketingVisibility}</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenModal('sponsorship', { sponsorshipPackage: tier.name })
                  }
                  className="w-full py-2.5 bg-pharma-navy hover:bg-slate-800 text-white text-sm font-semibold rounded transition-colors"
                >
                  Enquire {tier.name}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-4">
            Note: All sponsorship tariffs are exclusive of 18% GST. Custom combinations can be
            discussed with {EVENT_DETAILS.organizer}.
          </p>
        </div>
      </section>

      {/* Add-on Branding */}
      <section className="bg-pharma-ice section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
              Targeted Onsite Touchpoints
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
              Add-On Sponsorship &amp; Branding Inventory
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-pharma-navy text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Branding Asset</th>
                    <th className="px-6 py-3.5">Tariff (Excl. GST)</th>
                    <th className="px-6 py-3.5">Scope &amp; Placement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {ADDON_SPONSORSHIPS.map((addon) => (
                    <tr key={addon.id}>
                      <td className="px-6 py-4 font-bold text-pharma-navy">
                        {addon.title}
                        <span className="block text-xs font-normal text-slate-500 mt-0.5">
                          {addon.bestFor}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-pharma-teal">
                        {addon.priceDisplay}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{addon.deliverables.join(' • ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Enquiry Form */}
      <section className="bg-white section-pad">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <InlineRegistrationForm
            formType="sponsorship"
            title="Request Sponsorship Deck & Availability"
            subtitle="Select a tier or add-on branding package and our partnerships desk will send the deliverable matrix."
            submitLabel="Submit Sponsorship Enquiry"
          />
        </div>
      </section>
    </>
  );
};

export default SponsorshipsPage;
