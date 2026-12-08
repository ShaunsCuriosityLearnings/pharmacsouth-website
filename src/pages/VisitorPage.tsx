import React from 'react';
import { MapPin, Clock, Calendar, ExternalLink, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import FaqAccordion from '../components/common/FaqAccordion';
import { EVENT_DETAILS, VISITOR_PROFILE_GROUPS, FAQS } from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface VisitorPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const VisitorPage: React.FC<VisitorPageProps> = ({ onOpenModal }) => {
  const travelOptions = [
    {
      mode: 'Chennai International Airport (MAA)',
      detail: 'Approx. 7 km / 15–20 mins via GST Road & Mount Poonamallee High Road.',
    },
    {
      mode: 'Chennai Metro Rail',
      detail: 'Nearest interchange stations: Guindy Metro and Alandur Metro (~3.5–4.5 km).',
    },
    {
      mode: 'Railway Connectivity',
      detail: 'Guindy Railway Station (~4 km) and MGR Chennai Central (~16 km).',
    },
  ];

  return (
    <>
      <SEO
        title="For Visitors | Trade Registration, Venue & Schedule | PHARMAC SOUTH 2027"
        description="Complimentary trade visitor registration for PHARMAC SOUTH 2027 (08–09 July 2027, Chennai Trade Centre). Explore visitor profiles, seminar access, and venue travel guide."
        canonical="https://pharmacsouth.com/for-visitors"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
              Trade Visitor Information
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Visit PHARMAC SOUTH 2027 in Chennai
            </h1>
            <p className="text-base text-slate-300">
              Entry is complimentary for verified pharmaceutical, nutraceutical, biotechnology,
              regulatory, and healthcare manufacturing professionals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('visitor')}
            className="px-6 py-3 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded shrink-0 transition-colors"
          >
            Register for Visitor Pass
          </button>
        </div>
      </section>

      {/* Event Logistics Strip */}
      <section className="bg-pharma-ice border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-pharma-teal shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-pharma-navy">Exhibition Dates</p>
              <p className="text-slate-600">{EVENT_DETAILS.dates}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-pharma-teal shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-pharma-navy">Visiting Hours</p>
              <p className="text-slate-600">{EVENT_DETAILS.timings} (Both Days)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-pharma-teal shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-pharma-navy">{EVENT_DETAILS.venue}</p>
              <p className="text-slate-600">{EVENT_DETAILS.venueAddress}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor Profiles */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
              Who Attends
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
              Target Buyer &amp; Delegate Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VISITOR_PROFILE_GROUPS.map((group) => (
              <div
                key={group.title}
                className="bg-pharma-ice border border-slate-200 rounded-md p-6 space-y-3"
              >
                <h3 className="text-base font-bold text-pharma-navy">{group.title}</h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  {group.roles.map((role) => (
                    <li key={role} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pharma-teal shrink-0 mt-0.5" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel & Inline Form */}
      <section className="bg-pharma-ice section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                Reaching Chennai Trade Centre
              </p>
              <h2 className="text-2xl font-bold text-pharma-navy">Venue &amp; Travel Access</h2>
            </div>

            <div className="space-y-4">
              {travelOptions.map((item) => (
                <div
                  key={item.mode}
                  className="bg-white border border-slate-200 rounded-md p-4 space-y-1"
                >
                  <p className="text-sm font-bold text-pharma-navy">{item.mode}</p>
                  <p className="text-xs text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>

            <a
              href={EVENT_DETAILS.venueMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
            >
              Open Chennai Trade Centre in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="pt-4">
              <h3 className="text-lg font-bold text-pharma-navy mb-3">Visitor FAQs</h3>
              <FaqAccordion items={FAQS.slice(0, 4)} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <InlineRegistrationForm
              formType="visitor"
              title="Visitor Pass Pre-Registration"
              subtitle="Pre-register to receive your badge confirmation ahead of 08 July 2027. Trade ID / business card required at entry."
              submitLabel="Complete Visitor Registration"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default VisitorPage;
