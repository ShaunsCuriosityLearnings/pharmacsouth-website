import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import {
  EVENT_DETAILS,
  IDMA_MILESTONES,
  INDIAN_PHARMA_ACCOMPLISHMENTS,
  PAST_EDITIONS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface AboutUsPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onOpenModal }) => {
  return (
    <>
      <SEO
        title="About PHARMAC SOUTH | Orbit Exhibitions & IDMA TNPKSB"
        description="Learn about PHARMAC SOUTH (13th Edition, July 2027), organized by Orbit Exhibitions Pvt. Ltd. in collaboration with IDMA Tamil Nadu, Puducherry & Kerala State Board."
        canonical="https://pharmacsouth.com/about-us"
      />

      {/* Page Header */}
      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            About the Exhibition
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl leading-tight">
            Twelve Years Connecting South India&apos;s Pharmaceutical Ecosystem
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            PHARMAC SOUTH is an annual B2B pharmaceutical, nutraceutical, machinery, and contract
            manufacturing exhibition organized by {EVENT_DETAILS.organizer} in association with{' '}
            {EVENT_DETAILS.associationPartner}.
          </p>
        </div>
      </section>

      {/* Organizers & IDMA Partnership */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl font-bold text-pharma-navy">
              Organized by Orbit Exhibitions Pvt. Ltd.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Headquartered in Mumbai and active in industrial trade delegations and technical
              exhibitions for over three decades, Orbit Exhibitions launched PHARMAC SOUTH in 2014
              to address a focused industry need: creating a dedicated regional forum for
              South India&apos;s expanding pharmaceutical formulation and bulk-drug manufacturing
              base.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Today, the exhibition rotates around key southern manufacturing corridors and anchors
              its flagship July edition at the Chennai Trade Centre, drawing plant engineers,
              quality assurance professionals, procurement directors, and CDMO partners from Tamil
              Nadu, Puducherry, Karnataka, Kerala, Telangana, and Andhra Pradesh.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/founders-story"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
              >
                Read the Founder&apos;s Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={EVENT_DETAILS.pdfs.postShowReport2026}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-navy hover:underline"
              >
                <FileText className="w-4 h-4" />
                2026 Post-Show Report (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-pharma-ice border border-slate-200 rounded-md p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-pharma-navy">
              IDMA TNPKSB Technical Collaboration
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Co-hosted with the{' '}
              <strong className="text-pharma-navy">{EVENT_DETAILS.associationPartner}</strong>,
              PHARMAC SOUTH integrates an exhibition floor with the annual{' '}
              <em>Conference of Knowledge &amp; Innovation</em>—giving exhibitors and visitors direct
              access to regulatory policy discussions and Schedule M compliance workshops.
            </p>
            <ul className="space-y-3 pt-2">
              {IDMA_MILESTONES.map((milestone) => (
                <li key={milestone.year} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-pharma-navy">
                      {milestone.year} — {milestone.title}:
                    </strong>{' '}
                    {milestone.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Indian Pharmaceutical Industry Context */}
      <section className="bg-pharma-ice section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
              Sector Fundamentals
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
              India&apos;s Pharmaceutical Manufacturing Footprint
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDIAN_PHARMA_ACCOMPLISHMENTS.map((item) => (
              <div
                key={item.label}
                className="bg-white border border-slate-200 rounded-md p-6 space-y-2"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-pharma-teal">
                  {item.label}
                </p>
                <h3 className="text-2xl font-extrabold text-pharma-navy">{item.value}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edition History */}
      <section className="bg-white section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                Chronology
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
                Edition Journey (2014 – 2027)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="px-5 py-2.5 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded transition-colors"
            >
              Join the 2027 Edition
            </button>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {PAST_EDITIONS.map((ed) => (
              <div
                key={ed.year}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-2 text-sm font-bold text-pharma-teal">{ed.year}</div>
                <div className="md:col-span-5 text-base font-bold text-pharma-navy">
                  {ed.dates}
                </div>
                <div className="md:col-span-5 text-sm text-slate-600">{ed.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUsPage;
