import React from 'react';
import { Link } from 'react-router-dom';
import { Check, FileText, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import StallCalculator from '../components/exhibitors/StallCalculator';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import {
  EVENT_DETAILS,
  EXHIBITOR_PROFILE_CATEGORIES,
  STALL_RATES,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface ExhibitorPageProps {
  onOpenModal: (tab: ModalTab, prefill?: { stallSize?: string; stallType?: string }) => void;
}

const ExhibitorPage: React.FC<ExhibitorPageProps> = ({ onOpenModal }) => {
  return (
    <>
      <SEO
        title="For Exhibitors | Stall Rates, Profiles & Floor Plan | PHARMAC SOUTH 2027"
        description="Book an exhibition stall at PHARMAC SOUTH 2027 (08–09 July 2027, Chennai Trade Centre). Shell Space ₹11,500/sqm, Bare Space ₹11,000/sqm, MSME PMS scheme eligibility."
        canonical="https://pharmacsouth.com/for-exhibitors"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
              Exhibitor Prospectus &amp; Tariff
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Exhibit at PHARMAC SOUTH 2027
            </h1>
            <p className="text-base text-slate-300">
              {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}. Showcase machinery,
              cleanrooms, analytical instrumentation, and CDMO services to 10,000+ industry buyers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="px-5 py-3 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded transition-colors"
            >
              Book a Stall Now
            </button>
            <a
              href={EVENT_DETAILS.pdfs.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 border border-white/30 hover:bg-white/10 text-white text-sm font-semibold rounded inline-flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Brochure (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Exhibitor Profile Grid */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
              Who Should Exhibit
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
              Exhibitor Product &amp; Service Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {EXHIBITOR_PROFILE_CATEGORIES.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-base font-bold text-pharma-navy">{group.title}</h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tariff & Interactive Stall Calculator */}
      <section className="bg-pharma-ice section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                Transparent Tariff
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
                Calculate Stall Cost &amp; Indicative MSME Support
              </h2>
            </div>
            <Link
              to="/msme-reimbursement"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
            >
              Read Full MSME PMS Scheme Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StallCalculator
            onSelectStall={(size, type) =>
              onOpenModal('exhibitor', { stallSize: size, stallType: type })
            }
          />

          {/* Space Comparison Table */}
          <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-pharma-navy text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Space Option</th>
                    <th className="px-6 py-3.5">Tariff (Excl. 18% GST)</th>
                    <th className="px-6 py-3.5">Standard Sizing</th>
                    <th className="px-6 py-3.5">Package Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-6 py-4 font-bold text-pharma-navy">Shell Space (Built-Up)</td>
                    <td className="px-6 py-4 font-semibold text-pharma-teal">
                      ₹{STALL_RATES.shellPerSqm.toLocaleString('en-IN')} / sqm
                    </td>
                    <td className="px-6 py-4 text-slate-600">9, 12, 18 sqm+</td>
                    <td className="px-6 py-4 text-slate-600">
                      Octonorm partitions, carpet, fascia, spotlights, table, 2 chairs, waste bin,
                      15A/5A power socket.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-pharma-navy">Bare Space (Raw)</td>
                    <td className="px-6 py-4 font-semibold text-pharma-teal">
                      ₹{STALL_RATES.barePerSqm.toLocaleString('en-IN')} / sqm
                    </td>
                    <td className="px-6 py-4 text-slate-600">18, 36, 72 sqm+</td>
                    <td className="px-6 py-4 text-slate-600">
                      Marked floor area only for custom double-deck or island pavilion fabrication.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Exhibitor Booking Form */}
      <section className="bg-white section-pad">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <InlineRegistrationForm
            formType="exhibitor"
            title="Request Available Stall Locations & Proforma Invoice"
            subtitle="Submit your preferred area and space type. Our exhibition sales desk will share the current Hall 3A & 3B floor plan."
            submitLabel="Submit Stall Enquiry"
          />
        </div>
      </section>
    </>
  );
};

export default ExhibitorPage;
