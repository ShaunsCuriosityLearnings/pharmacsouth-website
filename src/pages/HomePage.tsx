import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { ExhibitorLogoMarquee } from '../components/common/ExhibitorLogoMarquee';
import { ExhibitorPavilionShowcase } from '../components/common/ExhibitorPavilionShowcase';
import { VisitorRoleMarquee } from '../components/common/VisitorRoleMarquee';
import { ParticipationHighlights } from '../components/common/ParticipationHighlights';
import { TestimonialsCarousel } from '../components/common/TestimonialsCarousel';
import { TrackRecordAlbums } from '../components/common/TrackRecordAlbums';
import { SpeakersSection } from '../components/common/SpeakersSection';
import { CountdownTimer } from '../components/common/CountdownTimer';
import {
  EVENT_DETAILS,
  KEY_METRICS,
  BLOG_ARTICLES,
} from '../data/pharmacData';
import { trackCtaClick } from '../config/analytics';
import { ModalTab } from '../components/forms/RegistrationModal';

interface HomePageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const HERO_SCENES = [
  {
    src: '/assets/images/Hero%20Section%20images.png',
    alt: 'Pharmaceutical innovation and molecular science visualization at Pharmac South 2027',
  },
  {
    src: '/assets/images/Hero%20Section%20Images%20(1).png',
    alt: 'IDMA (TNPKSB) pharmaceutical conference hall with industry delegates at Pharmac South',
  },
  {
    src: '/assets/images/Hero%20Section%20Images%20(2).png',
    alt: 'Live pharmaceutical manufacturing machinery and turnkey solutions on the Pharmac South exhibition floor',
  },
];

const HomePage: React.FC<HomePageProps> = ({ onOpenModal }) => {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const bgTimer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6000);
    return () => clearInterval(bgTimer);
  }, []);

  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'ExhibitionEvent',
    name: `${EVENT_DETAILS.brandName} 2027`,
    startDate: EVENT_DETAILS.startDateISO,
    endDate: '2027-07-10T18:00:00+05:30',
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
  };

  const featuredBriefings = BLOG_ARTICLES.slice(0, 3);

  return (
    <div className="bg-white text-slate-900 overflow-x-clip">
      <SEO
        title="Pharmac South 2027 | South India's High Powered Pharma, Nutra & CDMO Exhibition"
        description="Join 150+ exhibitors and 4,000+ B2B visitors at Pharmac South 2027 (09 – 10 July 2027) at Hall 3, Chennai Trade Centre. Jointly organized by Orbit Exhibitions & IDMA (TNPKSB)."
        canonical="https://pharmacsouth.com/"
        type="event"
        schema={eventSchema}
      />

      {/* 1. FULL-WIDTH EDITORIAL HERO (Edge-to-Edge Image + Generous Content Spacing) */}
      <section className="relative w-full bg-pharma-deep text-white overflow-hidden min-h-[430px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-end">
        {HERO_SCENES.map((scene, idx) => (
          <img
            key={scene.src}
            src={scene.src}
            alt={scene.alt}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
              idx === activeScene ? 'opacity-80' : 'opacity-0'
            }`}
          />
        ))}

        {/* Bottom-Left Scrim Keeping Top/Right Photography Clear */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/55 to-[#061224]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/88 via-[#061224]/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full px-5 sm:px-12 lg:px-20 xl:px-24 pt-20 sm:pt-28 pb-10 sm:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-10">
          <div className="max-w-3xl space-y-5 sm:space-y-6 text-left">
            <p className="inline-block text-xs sm:text-sm font-semibold text-amber-300 tracking-wide bg-white/10 border border-amber-300/30 px-3.5 py-1.5 rounded-full">
              12th Edition &middot; {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
            </p>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold font-heading leading-[1.24] sm:leading-[1.2] tracking-normal text-white">
              South India&apos;s High Powered Pharmaceutical, Nutraceutical and Contract
              Manufacturers Exhibition.
            </h1>

            <h2 className="text-base sm:text-xl font-semibold text-teal-200 max-w-2xl leading-relaxed tracking-normal">
              Empowering the Pharma Industry through Innovation, Automation and Sustainable Growth.
            </h2>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Connecting pharmaceutical machinery, cleanroom engineering, analytical
              instrumentation, APIs, and contract manufacturers around automation and sustainable
              plant growth — jointly organized by{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.organizer}</span> and{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.associationPartner}</span>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => {
                  trackCtaClick('hero_exhibitor', '/');
                  onOpenModal('exhibitor');
                }}
                className="pl-5 pr-2 py-2 rounded-full bg-white hover:bg-slate-100 text-pharma-navy font-semibold text-xs sm:text-sm inline-flex items-center gap-3 shadow-sm transition-colors"
              >
                <span>Book Exhibitor Stall</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-pharma-deep text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  trackCtaClick('hero_visitor', '/');
                  onOpenModal('visitor');
                }}
                className="py-2 px-3 text-xs sm:text-sm font-semibold text-white hover:text-amber-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Visitor Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={EVENT_DETAILS.pdfs.postShowReport2026}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-200 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-amber-300" />
                <span>2026 Post-Show Report</span>
              </a>
            </div>
          </div>

          {/* Bottom-Right Countdown Timer + Scene Switcher */}
          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <CountdownTimer targetIso={EVENT_DETAILS.startDateISO} />
            <div className="flex items-center gap-1.5">
              {HERO_SCENES.map((scene, idx) => (
                <button
                  key={scene.src}
                  type="button"
                  onClick={() => setActiveScene(idx)}
                  aria-label={`Show hero scene ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeScene ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIFTED FLOATING SCALE METRICS BAR */}
      <section className="relative z-20 -mt-8 sm:-mt-10 pb-4 bg-transparent">
        <div className="px-4 sm:px-8 lg:px-16">
          <div className="max-w-6xl mx-auto bg-white rounded-xl sm:rounded-2xl border border-slate-200/75 shadow-[0_20px_50px_-14px_rgba(11,31,58,0.16),0_8px_20px_-8px_rgba(11,31,58,0.08)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 text-center">
            {KEY_METRICS.map((m) => (
              <div key={m.label} className="py-3.5 sm:py-4 px-3 sm:px-5 flex flex-col items-center justify-center">
                <p className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading tabular-nums leading-none">
                  {m.value}
                </p>
                {m.label && (
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-pharma-teal mt-1.5">
                    {m.label}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExhibitorLogoMarquee onOpenExhibitorModal={() => onOpenModal('exhibitor')} />

      {/* 3. THE PURPOSE (Asymmetric Editorial Spread on Soft Teal Mist) */}
      <section className="section-pad bg-pharma-teal-mist border-b border-pharma-teal-border/60">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          <div className="lg:col-span-5 space-y-3">
            <span className="editorial-kicker">The Chennai Mandate</span>
            <figure className="pt-1">
              <div className="aspect-[4/3] overflow-hidden bg-slate-200 rounded-sm">
                <img
                  src="/assets/images/pharma-automation.jpg"
                  alt="Pharmaceutical automation, cleanroom engineering, and digital manufacturing"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-[1.85rem] font-serif text-pharma-navy leading-[1.35]">
              Empowering the Pharma Industry through Innovation, Automation and Sustainable Growth
              across South India&apos;s pharmaceutical, nutraceutical, and contract manufacturing
              ecosystem.
            </h2>

            <div className="border-t border-slate-300/80 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-pharma-navy font-heading">
                  Innovation &amp; Plant Automation
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  Evaluate WHO-GMP aligned processing machinery, automated packaging, cleanroom
                  HVAC, water systems, and QA/QC instrumentation across Tamil Nadu, Telangana,
                  Karnataka, Andhra Pradesh, and Kerala.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-pharma-navy font-heading">
                  Exclusive Conference by IDMA (TNPKSB)
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  Focused technical sessions curated by IDMA (TNPKSB) addressing regulatory
                  compliance, sustainable manufacturing, CDMO scale-up, and nutraceutical
                  innovation alongside the exhibition floor.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                to="/about-us"
                className="text-sm font-semibold text-pharma-navy hover:text-pharma-crimson inline-flex items-center gap-1.5 transition-colors"
              >
                <span>About Us &amp; Founder&apos;s Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXHIBITION SECTORS (Interactive 10-Pavilion Specification) */}
      <ExhibitorPavilionShowcase onOpenExhibitorModal={() => onOpenModal('exhibitor')} />

      {/* 4B. WHY PHARMAC SOUTH (6 Photo-Backed Outcome Cards) */}
      <ParticipationHighlights onOpenModal={onOpenModal} />

      {/* 4C. VISITOR PROFILES (30 Decision-Maker Profiles) */}
      <VisitorRoleMarquee onOpenVisitorModal={() => onOpenModal('visitor')} />

      {/* 5. CREDIBILITY: EXHIBITOR VOICES & 2014–2026 LEGACY */}
      <TestimonialsCarousel onOpenExhibitorModal={() => onOpenModal('exhibitor')} />
      <TrackRecordAlbums compact />

      {/* 5B. SPEAKERS AT 2027 */}
      <SpeakersSection onOpenModal={onOpenModal} bgClassName="bg-pharma-ice" />

      {/* 6. INDUSTRY BRIEFINGS & QUIET CLOSING INVITATION */}
      <section className="section-pad bg-white border-b border-slate-200">
        <div className="editorial-container space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="editorial-kicker">Industry Insights</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
                Briefings &amp; Press Coverage
              </h2>
            </div>
            <Link
              to="/blogs"
              className="text-xs sm:text-sm font-semibold text-pharma-teal hover:text-pharma-navy inline-flex items-center gap-1 transition-colors"
            >
              <span>All Articles ({BLOG_ARTICLES.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mobile-scroll-row-md md:grid-cols-3 md:gap-8 md:border-t md:border-slate-300/80 md:pt-6">
            {featuredBriefings.map((post) => (
              <Link
                key={post.slug}
                to={`/blogs/${post.slug}`}
                className="group w-[82vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-start bg-white md:bg-transparent border border-slate-200 md:border-0 rounded-xl md:rounded-none p-5 md:p-0 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-pharma-teal">{post.category}</p>
                  <h3 className="text-base sm:text-lg font-bold text-pharma-navy group-hover:text-pharma-crimson font-heading leading-snug transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-700 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
                <div className="text-xs sm:text-[13px] text-slate-600 flex items-center justify-between pt-2">
                  <span>{post.date}</span>
                  <span className="font-semibold text-pharma-navy group-hover:text-pharma-crimson transition-colors">
                    Read &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Dual-Path Closing Band (Teal Secondary Feature Band) */}
      <section className="bg-pharma-teal text-white py-10 sm:py-14">
        <div className="editorial-container flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.venue}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading leading-tight">
              Exhibit at Pharmac South 2027
            </h2>
            <p className="text-sm sm:text-[15px] text-teal-50/90 leading-relaxed">
              Reserve your exhibition space in Hall 3, Chennai Trade Centre and connect directly
              with 4,000+ pharmaceutical, nutraceutical, and CDMO decision-makers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="h-11 px-6 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Book Exhibitor Stall</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('visitor')}
              className="h-11 px-6 bg-white text-pharma-teal hover:bg-teal-50 text-xs sm:text-sm font-semibold rounded-sm transition-colors"
            >
              Visitor Registration
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
