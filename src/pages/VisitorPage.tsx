import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowUpRight, ArrowRight, Check, Compass } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { ExhibitorLogoMarquee } from '../components/common/ExhibitorLogoMarquee';
import { ExhibitorPavilionShowcase } from '../components/common/ExhibitorPavilionShowcase';
import { VisitorRoleMarquee } from '../components/common/VisitorRoleMarquee';
import { TrackRecordAlbums } from '../components/common/TrackRecordAlbums';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import FaqAccordion from '../components/common/FaqAccordion';
import {
  EVENT_DETAILS,
  VISITOR_PAGE_FAQS,
} from '../data/pharmacData';
import { ModalTab } from '../components/forms/RegistrationModal';

interface VisitorPageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const VISITOR_OUTCOMES = [
  {
    title: 'Revised Schedule M & WHO-GMP Upgrades',
    detail:
      'Compare cleanroom HVAC, WFI water systems, isolator lines, and QA/QC instrumentation side-by-side for plant compliance across South India.',
  },
  {
    title: 'Live Processing & Packaging Demos',
    detail:
      'Inspect operating tablet compression, sterile vial filling, blister packaging, and serialization machinery directly on the 5,000 sqm floor.',
  },
  {
    title: '8 IDMA (TNPKSB) Technical Seminars',
    detail:
      'Join 8 focused sessions at the Conference of Knowledge & Innovation covering regulatory compliance, CDMO scale-up, and nutraceutical trends.',
  },
  {
    title: 'Direct CDMO, API & Excipient Sourcing',
    detail:
      'Meet 200+ contract manufacturers, API producers, and botanical extract suppliers for regional distribution and third-party formulation tie-ups.',
  },
];

const VISIT_CHECKLIST = [
  'Complimentary B2B trade entry upon online pre-registration (ages 18+ only; children not permitted).',
  'Carry your visitor pass confirmation, government-issued photo ID, and business cards for networking.',
  'Ample on-site visitor parking is available at Chennai Trade Centre (charges apply by duration).',
  'Food courts and dining vendors operate on-site throughout exhibition hours (10:00 AM – 6:00 PM IST).',
];

const VisitorPage: React.FC<VisitorPageProps> = ({ onOpenModal }) => {
  const visitorSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ExhibitionEvent',
        name: `${EVENT_DETAILS.brandName} 2027 — Trade Visitor Registration`,
        startDate: EVENT_DETAILS.startDateISO,
        endDate: '2027-07-10T18:00:00+05:30',
        isAccessibleForFree: true,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: EVENT_DETAILS.venue,
          address: EVENT_DETAILS.venueAddress,
        },
        organizer: {
          '@type': 'Organization',
          name: EVENT_DETAILS.organizer,
          url: EVENT_DETAILS.organizerWebsite,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: VISITOR_PAGE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen overflow-x-clip">
      <SEO
        title="Visitor Registration & Free B2B Pass | PHARMAC SOUTH 2027"
        description="Pre-register for your complimentary B2B trade visitor pass to Pharmac South 2027 (09 – 10 July 2027) at Hall 3A & 3B, Chennai Trade Centre. Meet 200+ pharma, machinery, cleanroom & CDMO exhibitors."
        canonical="https://pharmacsouth.com/for-visitors"
        type="event"
        schema={visitorSchema}
      />

      {/* 1. FULL-WIDTH PHOTOGRAPHIC VISITOR HERO */}
      <section className="relative w-full bg-pharma-deep text-white overflow-hidden min-h-[480px] sm:min-h-[520px] flex flex-col justify-end">
        <img
          src="/assets/images/10-1.webp"
          alt="Trade visitors and pharmaceutical delegates at Pharmac South Chennai Trade Centre"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/75 to-[#061224]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/92 via-[#061224]/60 to-[#061224]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-24 pt-20 sm:pt-24 pb-10 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-5 text-left">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              Complimentary B2B Trade Entry &middot; {EVENT_DETAILS.dates} &middot;{' '}
              {EVENT_DETAILS.venue}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold font-heading leading-[1.08] tracking-tight text-white">
              Source Pharma Machinery, Cleanrooms &amp; CDMO Partners in Chennai
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Designed for plant heads, R&amp;D scientists, QA/QC leaders, and procurement teams
              across South India. Evaluate 200+ exhibitors and attend 8 IDMA (TNPKSB) technical
              seminars across 5,000 sqm of air-conditioned exhibition space.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#visitor-pass-form"
                className="h-11 px-6 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white font-semibold text-xs sm:text-sm rounded-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Claim Free Visitor Pass</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenModal('visitor')}
                className="h-11 px-5 bg-pharma-teal hover:bg-pharma-teal-dark border border-pharma-teal text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors"
              >
                Express Modal Pass
              </button>
              <a
                href="#visitor-profile"
                className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-amber-300 underline underline-offset-4 transition-colors"
              >
                Who Should Attend
              </a>
            </div>

            <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">200+</p>
                <p className="text-xs text-slate-300 mt-1">Exhibitors</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  5,000 sqm
                </p>
                <p className="text-xs text-slate-300 mt-1">Air-Conditioned Hall</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading tabular-nums">
                  8 Seminars
                </p>
                <p className="text-xs text-slate-300 mt-1">IDMA (TNPKSB)</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-heading text-amber-300">Free</p>
                <p className="text-xs text-slate-300 mt-1">B2B Trade Entry (18+)</p>
              </div>
            </div>
          </div>

          {/* Right 5-Column Dual Image Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-left">
            <figure className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-pharma-navy shadow-2xl">
              <img
                src="/assets/images/7-1.webp"
                alt="10,000+ B2B pharmaceutical visitors and plant heads at Pharmac South"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#061224]/90 via-[#061224]/20 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 space-y-0.5">
                <p className="text-sm font-bold text-white font-heading">10,000+ B2B Visitors</p>
                <p className="text-[11px] text-slate-300">Decision-Makers &amp; QA Heads</p>
              </figcaption>
            </figure>

            <figure className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-pharma-navy shadow-2xl">
              <img
                src="/assets/images/pavilion-02.jpg"
                alt="Live pharmaceutical machinery and cleanroom engineering lines at Pharmac South"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#061224]/90 via-[#061224]/20 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 space-y-0.5">
                <p className="text-sm font-bold text-white font-heading">Live Machinery Floor</p>
                <p className="text-[11px] text-slate-300">Cleanrooms, OSD &amp; Lab Tech</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. PARTICIPATING BRANDS MARQUEE (Compact Visitor View) */}
      <ExhibitorLogoMarquee
        compact
        bgClassName="bg-white"
        kicker="Who You Will Meet"
        title="200+ Pharmaceutical, Machinery & CDMO Brands"
        ctaLabel="Pre-Register Free"
        onOpenExhibitorModal={() => onOpenModal('visitor')}
      />

      {/* 3. CONCRETE VISITOR VALUE: YOUR 2 DAYS AT PHARMAC SOUTH */}
      <section className="section-pad bg-pharma-teal-mist border-b border-pharma-teal-border/60">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          <div className="lg:col-span-5 space-y-4">
            <span className="editorial-kicker">Your 2 Days in Chennai</span>
            <figure className="space-y-2">
              <div className="aspect-[4/3] overflow-hidden bg-slate-200 rounded-sm">
                <img
                  src="/assets/images/pavilion-05.jpg"
                  alt="Pharmaceutical water systems and cleanroom engineering on the Pharmac South floor"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="text-xs sm:text-[13px] text-slate-600">
                Validated cleanroom infrastructure, WFI loops, and live equipment evaluations.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-[1.85rem] font-serif text-pharma-navy leading-[1.35]">
              Evaluate machinery, qualify new CDMO and API suppliers, and align your plant with
              Revised Schedule M — in two focused days.
            </h2>

            <div className="sm:border-t sm:border-slate-300/80 sm:pt-6 mobile-scroll-row sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6">
              {VISITOR_OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className="w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-white sm:bg-transparent border border-pharma-teal-border/80 sm:border-0 rounded-xl sm:rounded-none p-4 sm:p-0 space-y-1.5"
                >
                  <h3 className="text-base font-bold text-pharma-navy font-heading">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                to="/media"
                className="text-sm font-semibold text-pharma-navy hover:text-pharma-crimson inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Explore Past Edition Galleries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/blogs"
                className="text-sm font-medium text-pharma-teal hover:underline underline-offset-4"
              >
                Read Industry Briefings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT YOU CAN EXPLORE (Reused 10-Sector Interactive Showcase) */}
      <ExhibitorPavilionShowcase
        bgClassName="bg-white"
        kicker="On the Exhibition Floor"
        title="10 Specialized Sectors to Explore"
        ctaLabel="Pre-Register Free"
        onOpenExhibitorModal={() => onOpenModal('visitor')}
      />

      {/* 5. WHO SHOULD ATTEND (Reused 30 Decision-Maker Profiles Marquee) */}
      <div id="visitor-profile" className="scroll-mt-24">
        <VisitorRoleMarquee
          bgClassName="bg-pharma-ice"
          hideGuidelinesLink
          onOpenVisitorModal={() => onOpenModal('visitor')}
        />
      </div>

      {/* 6. PAST EXHIBITION ATMOSPHERE (Compact Track Record Strip) */}
      <TrackRecordAlbums
        compact
        bgClassName="bg-white"
        kicker="11 Completed Editions"
        title="Inside Previous Editions of Pharmac South"
      />

      {/* 7. VENUE, ARRIVAL & ENTRY PREPARATION */}
      <section className="section-pad bg-pharma-ice border-b border-slate-200">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <span className="editorial-kicker">Venue &amp; Visitor Logistics</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
                Plan Your Visit to Chennai Trade Centre
              </h2>
            </div>

            <div className="sm:border-t sm:border-slate-300/80 sm:pt-6 mobile-scroll-row sm:grid-cols-3 sm:gap-6 text-xs sm:text-sm">
              <div className="w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-white sm:bg-transparent border border-slate-200 sm:border-0 rounded-xl sm:rounded-none p-4 sm:p-0 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-pharma-teal">
                  <Calendar className="w-4 h-4" />
                  <span>Dates &amp; Hours</span>
                </div>
                <p className="font-bold text-pharma-navy">{EVENT_DETAILS.dates}</p>
                <p className="text-slate-700">{EVENT_DETAILS.timings}</p>
              </div>
              <div className="w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-white sm:bg-transparent border border-slate-200 sm:border-0 rounded-xl sm:rounded-none p-4 sm:p-0 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-pharma-teal">
                  <MapPin className="w-4 h-4" />
                  <span>Exhibition Hall</span>
                </div>
                <p className="font-bold text-pharma-navy">{EVENT_DETAILS.venue}</p>
                <p className="text-slate-700">{EVENT_DETAILS.venueAddress}</p>
              </div>
              <div className="w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none shrink-0 snap-start bg-white sm:bg-transparent border border-slate-200 sm:border-0 rounded-xl sm:rounded-none p-4 sm:p-0 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-pharma-teal">
                  <Compass className="w-4 h-4" />
                  <span>Entry &amp; Directions</span>
                </div>
                <p className="font-bold text-pharma-navy">Trade Visitors Only (18+)</p>
                <a
                  href={EVENT_DETAILS.venueMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pharma-teal font-semibold hover:underline inline-block"
                >
                  Open on Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-pharma-teal text-white rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-white font-heading">
              Pre-Visit Preparation Checklist
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-teal-50">
              {VISIT_CHECKLIST.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. DEDICATED VISITOR PASS REGISTRATION (Split Layout) */}
      <section
        id="visitor-pass-form"
        className="section-pad bg-white border-b border-slate-200 scroll-mt-24"
      >
        <div className="editorial-container">
          <InlineRegistrationForm formType="visitor" allowSwitch={false} splitLayout />
        </div>
      </section>

      {/* 9. VISITOR-ONLY FAQs (No Exhibitor Pricing Leakage) */}
      <FaqAccordion
        items={VISITOR_PAGE_FAQS}
        onOpenModal={onOpenModal}
        title="Visitor Frequently Asked Questions"
        subtitle="Key details on trade admission, complimentary pass registration, venue facilities, and Chennai Trade Centre logistics."
        categories={['All', 'Visitors', 'Venue & Timings', 'General']}
        bgClassName="bg-pharma-ice"
      />
    </div>
  );
};

export default VisitorPage;
