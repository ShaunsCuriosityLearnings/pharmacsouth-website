import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import {
  EVENT_DETAILS,
  IDMA_MILESTONES,
  INDIAN_PHARMA_ACCOMPLISHMENTS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface AboutUsPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onOpenModal }) => {
  return (
    <div className="bg-white text-slate-900">
      <SEO
        title="About Us & Founder's Story | PHARMAC SOUTH 2027"
        description="Learn about Pharmac South 2027, Founder Mr. Rupen Vikamsey, Orbit Exhibitions Pvt. Ltd., and the Indian Drug Manufacturers' Association (IDMA TNPKSB)."
        canonical="https://pharmacsouth.com/about-us"
      />

      {/* 1. CENTERED MONOGRAPH HEADER */}
      <section className="py-14 sm:py-20 border-b border-slate-200 bg-white">
        <div className="editorial-container">
          <div className="max-w-3xl space-y-5 text-left">
            <span className="editorial-kicker">
              About Pharmac South &middot; {EVENT_DETAILS.dates}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-pharma-navy font-heading leading-[1.12]">
              Twelve Years of Convening South India&apos;s Pharmaceutical &amp; CDMO Ecosystem
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Organized by <strong className="text-pharma-navy">{EVENT_DETAILS.organizer}</strong>{' '}
              in association with{' '}
              <strong className="text-pharma-navy">{EVENT_DETAILS.associationPartner}</strong>,
              Pharmac South anchors Chennai as the annual commercial and technical forum for drug,
              nutraceutical, and plant machinery manufacturers.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 pt-1">
              {EVENT_DETAILS.venue} &middot; {EVENT_DETAILS.venueAddress}
            </p>
          </div>
        </div>
      </section>

      {/* 2. PANORAMIC PLENARY PHOTOGRAPH + WHO WE ARE ESSAY */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-12">
          <figure className="space-y-2.5 text-left">
            <div className="aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-slate-100 rounded-sm">
              <img
                src="/assets/images/7-1.webp"
                alt="Pharmaceutical industry delegates at IDMA TNPKSB seminar in Chennai"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="text-xs text-slate-500">
              Senior pharmaceutical executives, plant heads, and QA directors at Chennai Trade
              Centre.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl font-bold text-pharma-navy font-heading leading-snug">
                A Focused Regional Platform for Contract Manufacturing &amp; Plant Engineering
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base text-slate-700 leading-[1.75] max-w-prose">
              <p>
                <strong>PHARMAC SOUTH</strong> brings together OEMs, formulators, and technical
                specialists across Pharmaceutical Machinery, Analytical Instrumentation, Cleanroom
                &amp; HVAC Engineering, Standardized Herbal &amp; Nutraceuticals, and Contract
                Manufacturing (CDMO).
              </p>
              <p>
                Co-hosted alongside the IDMA (TNPKSB){' '}
                <em>Conference of Knowledge &amp; Innovation</em>, the exhibition connects 200+
                exhibitors with 10,000+ trade visitors across Tamil Nadu, Telangana, Karnataka,
                Andhra Pradesh, and Kerala—supporting both Revised Schedule M modernization and
                export growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDER'S STORY (Warm Stone Editorial Spread) */}
      <section
        id="founders-story"
        className="section-pad bg-pharma-warm border-b border-slate-200 scroll-mt-24"
      >
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-left">
          <div className="lg:col-span-7 space-y-6">
            <span className="editorial-kicker">Founder&apos;s Story</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight">
              Pioneering a Commercial Platform Built on Measurable Value
            </h2>

            <blockquote className="text-lg sm:text-xl font-serif italic text-pharma-navy leading-relaxed border-l-2 border-pharma-crimson pl-5 py-1">
              &ldquo;Pharmac South was envisioned to bring validated pharmaceutical technologies,
              cleanroom systems, and contract manufacturing partnerships directly to South India&apos;s
              manufacturing leadership—delivering tangible commercial ROI for both emerging MSMEs
              and established industry leaders.&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
              Under the leadership of founder <strong>{EVENT_DETAILS.founderName}</strong>,{' '}
              {EVENT_DETAILS.organizer} grew Pharmac South from its 2014 inaugural edition into a
              trusted regional institution backed by returning exhibitors and state pharmaceutical
              associations.
            </p>

            <div className="pt-2">
              <p className="text-sm font-bold text-pharma-navy">{EVENT_DETAILS.founderName}</p>
              <p className="text-xs text-slate-600">{EVENT_DETAILS.founderTitle}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 border-t lg:border-t-0 lg:border-l border-slate-300/80 pt-8 lg:pt-0 lg:pl-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-pharma-cobalt">
                Our Vision
              </p>
              <h3 className="text-lg font-bold text-pharma-navy font-heading">
                Vision for Excellence
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Elevate the exhibition industry through professionalism and serve as a catalyst for
                SME and pharma growth, offering international exposure in South India.
              </p>
            </div>

            <div className="space-y-2 pt-6 border-t border-slate-300/80">
              <p className="text-xs font-semibold uppercase tracking-wider text-pharma-cobalt">
                Our Mission
              </p>
              <h3 className="text-lg font-bold text-pharma-navy font-heading">
                Mission for Growth
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Organize a premier exhibition that fosters networking, business promotion, and
                innovation across Southern India&apos;s pharmaceutical corridor and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. IDMA LEGACY TIMELINE */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Association Partner</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              {EVENT_DETAILS.associationPartner}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {IDMA_MILESTONES.map((m) => (
              <div key={m.year} className="border-t border-slate-300 pt-5 space-y-2">
                <span className="text-2xl font-bold text-pharma-crimson font-heading block tabular-nums">
                  {m.year}
                </span>
                <h3 className="text-base font-bold text-pharma-navy font-heading">{m.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDIAN PHARMA ACCOMPLISHMENTS (Open Typographic Stats) */}
      <section className="section-pad bg-pharma-ice">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Industry Context</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Indian Pharmaceutical Industry Accomplishments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-slate-300 pt-8">
            {INDIAN_PHARMA_ACCOMPLISHMENTS.map((acc) => (
              <div key={acc.label} className="space-y-1.5">
                <p className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading tabular-nums">
                  {acc.value}
                </p>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-pharma-cobalt">
                  {acc.label}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{acc.detail}</p>
              </div>
            ))}
          </div>

          {/* Quiet Closing Action Strip */}
          <div className="pt-8 border-t border-slate-300 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-sm font-bold text-pharma-navy">{EVENT_DETAILS.organizer}</p>
              <p className="text-xs text-slate-600">{EVENT_DETAILS.organizerAddress}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/for-exhibitors"
                className="h-10 px-5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Exhibitor Prospectus</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => onOpenModal('visitor')}
                className="text-xs sm:text-sm font-semibold text-pharma-navy hover:text-pharma-cobalt inline-flex items-center gap-1 transition-colors"
              >
                <span>Register as Visitor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
