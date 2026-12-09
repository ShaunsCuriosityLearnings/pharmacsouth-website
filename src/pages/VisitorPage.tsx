import React from 'react';
import { Calendar, MapPin, ArrowUpRight, Check, Compass } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import FaqAccordion from '../components/common/FaqAccordion';
import {
  EVENT_DETAILS,
  VISITOR_BENEFITS,
  VISITOR_PROFILE_GROUPS,
  VISITOR_ROLE_CARDS,
  FAQS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface VisitorPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const VisitorPage: React.FC<VisitorPageProps> = ({ onOpenModal }) => {
  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Visitor Registration & Free Pass | PHARMAC SOUTH 2027"
        description="Pre-register for your complimentary B2B trade visitor pass to Pharmac South 2027 (09 – 10 July 2027, Chennai Trade Centre). Explore 200+ pharma, nutra & CDMO exhibitors."
        canonical="https://pharmacsouth.com/for-visitors"
      />

      {/* 1. OPEN EDITORIAL VISITOR HEADER */}
      <section className="bg-pharma-warm border-b border-slate-200 py-14 sm:py-20">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <p className="editorial-kicker">
              Complimentary Trade Entry &middot; {EVENT_DETAILS.dates}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-pharma-navy font-heading leading-[1.12]">
              Explore Pharma, Nutraceutical &amp; CDMO Innovations in Chennai
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Connect with 200+ pharmaceutical machinery, cleanroom, analytical lab, API, and
              contract manufacturing exhibitors across 5,000 sqm at {EVENT_DETAILS.venue}.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#visitor-pass-form"
                className="h-11 px-6 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Claim Free Visitor Pass</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#visitor-profile"
                className="text-xs sm:text-sm font-semibold text-pharma-navy hover:text-pharma-cobalt underline underline-offset-4 transition-colors"
              >
                Who Attends
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-left">
            <figure className="space-y-1.5">
              <div className="aspect-[4/3] overflow-hidden bg-slate-200 rounded-sm">
                <img
                  src="/assets/images/7-1.webp"
                  alt="Trade Visitors at Pharmac South"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-slate-600">10,000+ B2B Visitors</figcaption>
            </figure>
            <figure className="space-y-1.5">
              <div className="aspect-[4/3] overflow-hidden bg-slate-200 rounded-sm">
                <img
                  src="/assets/images/10-1.webp"
                  alt="IDMA TNPKSB Knowledge Seminars"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-slate-600">8 IDMA Knowledge Seminars</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. WHY VISIT */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Why Visit</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Why Attend Pharmac South 2027?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VISITOR_BENEFITS.map((item) => (
              <div key={item.num} className="border-t border-slate-300 pt-4 space-y-2">
                <h3 className="text-base font-bold text-pharma-navy font-heading">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VISITOR PROFILE & BUYER ROLES */}
      <section
        id="visitor-profile"
        className="section-pad bg-pharma-ice border-b border-slate-200 scroll-mt-24"
      >
        <div className="editorial-container space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Target Attendees</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Visitor&apos;s Profile
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {VISITOR_PROFILE_GROUPS.map((grp, idx) => (
              <div
                key={grp.title}
                className={`rounded-sm p-6 sm:p-8 space-y-4 ${
                  idx === 1
                    ? 'bg-pharma-navy text-white'
                    : 'bg-white border border-slate-200 text-slate-900'
                }`}
              >
                <h3 className="text-lg font-bold font-heading">{grp.title}</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {grp.roles.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          idx === 1 ? 'text-amber-300' : 'text-pharma-cobalt'
                        }`}
                      />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Clean Typographic Directory of 30 Decision-Maker Roles */}
          <div className="pt-4 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
              Decision-Maker Roles Attending
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-700 border-t border-slate-300 pt-4">
              {VISITOR_ROLE_CARDS.map((card) => (
                <span key={card.id} className="font-medium text-pharma-navy">
                  {card.role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VENUE LOGISTICS */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-8 text-left">
          <h2 className="text-2xl font-bold text-pharma-navy font-heading">
            Venue &amp; Visitor Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-6 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-pharma-cobalt">
                <Calendar className="w-4 h-4" />
                <span>Exhibition Dates &amp; Timings</span>
              </div>
              <p className="font-bold text-pharma-navy">{EVENT_DETAILS.dates}</p>
              <p className="text-slate-600">{EVENT_DETAILS.timings}</p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-pharma-cobalt">
                <MapPin className="w-4 h-4" />
                <span>Venue Address</span>
              </div>
              <p className="font-bold text-pharma-navy">{EVENT_DETAILS.venue}</p>
              <p className="text-slate-600">{EVENT_DETAILS.venueAddress}</p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-pharma-cobalt">
                <Compass className="w-4 h-4" />
                <span>Entry &amp; Directions</span>
              </div>
              <p className="font-bold text-pharma-navy">Trade Visitors Only (18+)</p>
              <a
                href={EVENT_DETAILS.venueMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pharma-cobalt font-semibold hover:underline inline-block"
              >
                Open Chennai Trade Centre on Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEDICATED VISITOR PASS REGISTRATION */}
      <section id="visitor-pass-form" className="section-pad bg-pharma-warm scroll-mt-24">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <InlineRegistrationForm formType="visitor" allowSwitch={false} />
        </div>
      </section>

      <FaqAccordion
        items={FAQS}
        onOpenModal={onOpenModal}
        title="Visitor Frequently Asked Questions"
      />
    </div>
  );
};

export default VisitorPage;
