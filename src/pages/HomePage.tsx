import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  FileText,
  Check,
  Building2,
  Award,
  ExternalLink,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import FaqAccordion from '../components/common/FaqAccordion';
import {
  EVENT_DETAILS,
  KEY_METRICS,
  EXHIBITOR_PROFILE_CATEGORIES,
  VISITOR_PROFILE_GROUPS,
  SPONSORSHIP_TIERS,
  PAST_EDITIONS,
  VERIFIED_TESTIMONIALS,
  FAQS,
} from '../data/pharmacData';
import { trackCtaClick } from '../config/analytics';
import { ModalTab } from '../components/forms/RegistrationModal';

interface HomePageProps {
  onOpenModal: (tab: ModalTab) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOpenModal }) => {
  const pillars = [
    {
      index: '01',
      title: 'Revised Schedule M Compliance',
      detail:
        'Connect directly with cleanroom engineers, HVAC specialists, water system providers, and validation consultants supporting South India’s GMP upgrades.',
    },
    {
      index: '02',
      title: 'CDMO & Contract Manufacturing',
      detail:
        'Meet WHO-GMP, EU-GMP, and PICS-accredited formulation, sterile injectable, and API outsourcing partners across Tamil Nadu, Karnataka, Telangana, and Andhra Pradesh.',
    },
    {
      index: '03',
      title: 'Nutraceuticals & Allied Packaging',
      detail:
        'Explore high-speed blister, cartoning, track-and-trace serialization, herbal extract, and functional dosage solutions under one roof.',
    },
  ];

  const galleryPreview = [
    {
      src: '/assets/images/2-1.webp',
      caption: 'Hall 3 Entrance & Registration Plaza — Chennai Trade Centre',
    },
    {
      src: '/assets/images/5-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp',
      caption: 'IDMA TNPKSB Conference of Knowledge & Innovation',
    },
    {
      src: '/assets/images/3-1.webp',
      caption: 'Machinery & Cleanroom Technology Exhibition Floor',
    },
    {
      src: '/assets/images/6-1.webp',
      caption: 'B2B Buyer-Seller Meetings & Technical Demonstrations',
    },
  ];

  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${EVENT_DETAILS.brandName} — ${EVENT_DETAILS.editionLabel}`,
    startDate: EVENT_DETAILS.startDateISO,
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

  return (
    <>
      <SEO
        title="PHARMAC SOUTH 2027 | South India’s Premier Pharmaceutical & Nutraceutical Exhibition"
        description="13th Edition of PHARMAC SOUTH (08–09 July 2027) at Chennai Trade Centre. Co-hosted with IDMA TNPKSB. Connect with 200+ pharma machinery, CDMO, formulation, and packaging exhibitors."
        canonical="https://pharmacsouth.com/"
        schema={eventSchema}
      />

      {/* 1. HERO SECTION */}
      <section className="bg-pharma-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-widest text-teal-400">
                <span>{EVENT_DETAILS.editionLabel}</span>
                <span className="text-white/30">&bull;</span>
                <span>Co-Hosted with {EVENT_DETAILS.associationPartner}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                South India&apos;s Premier Pharmaceutical &amp; Nutraceutical Manufacturing Exhibition
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Where formulation leaders, plant engineering teams, Schedule M solution providers,
                and CDMOs convene in Chennai for two days of high-intent technical sourcing and
                regulatory dialogue.
              </p>

              {/* Event Metadata Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 pb-2 border-y border-white/15 text-sm">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Dates</p>
                    <p className="font-semibold text-white">{EVENT_DETAILS.dates}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Venue</p>
                    <p className="font-semibold text-white">Hall 3A &amp; 3B, CTC Chennai</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Timings</p>
                    <p className="font-semibold text-white">{EVENT_DETAILS.timings}</p>
                  </div>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    trackCtaClick('hero_book_stall', '/');
                    onOpenModal('exhibitor');
                  }}
                  className="px-6 py-3.5 bg-pharma-teal-bright hover:bg-teal-600 text-white font-semibold text-sm rounded inline-flex items-center gap-2 transition-colors"
                >
                  Book an Exhibition Stall
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackCtaClick('hero_visitor_pass', '/');
                    onOpenModal('visitor');
                  }}
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-semibold text-sm rounded transition-colors"
                >
                  Register as a Visitor
                </button>
                <a
                  href={EVENT_DETAILS.pdfs.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-teal-200 px-2 py-2 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Brochure (PDF)
                </a>
              </div>
            </div>

            {/* Right Visual Frame */}
            <div className="lg:col-span-5">
              <figure className="border border-white/15 rounded-md overflow-hidden bg-[#08172B]">
                <img
                  src="/assets/images/1-1.webp"
                  alt="PHARMAC SOUTH exhibition entrance at Chennai Trade Centre"
                  className="w-full h-64 sm:h-80 lg:h-[360px] object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-300 flex items-center justify-between border-t border-white/10">
                  <span>Chennai Trade Centre, Nandambakkam</span>
                  <span className="text-teal-400 font-medium">Organized by Orbit Exhibitions</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY EXHIBITION METRICS */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="py-8 px-4 sm:px-6 first:pl-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-pharma-navy tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm font-bold text-pharma-teal mt-1">{metric.label}</p>
                <p className="text-xs text-slate-500 mt-1">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STRATEGIC FOCUS & INDUSTRY PILLARS */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                2027 Strategic Mandate
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy leading-tight">
                Focused on South India&apos;s Industrial &amp; Regulatory Priorities
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-base text-slate-600 leading-relaxed">
                With Chennai, Hosur, Puducherry, Hyderabad, Visakhapatnam, and Bengaluru forming
                one of Asia&apos;s fastest-scaling formulation and med-tech corridors, PHARMAC SOUTH
                bridges equipment suppliers, contract manufacturers, and quality-assurance buyers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-10">
            {pillars.map((p) => (
              <div key={p.index} className="space-y-3">
                <span className="text-xs font-bold tracking-widest text-pharma-teal font-mono">
                  {p.index}
                </span>
                <h3 className="text-lg font-bold text-pharma-navy">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DUAL TRACK: EXHIBITORS VS VISITORS */}
      <section className="bg-pharma-ice section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Exhibitor Track */}
            <div className="bg-white border border-slate-200 rounded-md p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-pharma-teal">
                  For Suppliers &amp; CDMOs
                </span>
                <h2 className="text-2xl font-bold text-pharma-navy">
                  Exhibit Before Southern Pharma Decision-Makers
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Demonstrate operating machinery, formulation capabilities, cleanroom systems, and
                  lab analytical hardware to plant heads, QA/QC directors, and procurement leads.
                </p>
                <ul className="space-y-2 pt-2">
                  {EXHIBITOR_PROFILE_CATEGORIES[0].items.slice(0, 6).map((cat) => (
                    <li key={cat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-600">
                  Shell Space <strong className="text-pharma-navy">₹11,500/sqm</strong> &middot; Bare
                  Space <strong className="text-pharma-navy">₹11,000/sqm</strong>
                </div>
                <Link
                  to="/for-exhibitors"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:text-pharma-navy transition-colors"
                >
                  Explore Exhibitor Packages
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visitor Track */}
            <div className="bg-white border border-slate-200 rounded-md p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-pharma-cobalt">
                  For Pharma &amp; Nutra Buyers
                </span>
                <h2 className="text-2xl font-bold text-pharma-navy">
                  Source Machinery, Ingredients &amp; Regulatory Insights
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Trade entry is complimentary for verified industry professionals. Evaluate
                  side-by-side vendor benchmarks and attend technical sessions without travel
                  outside South India.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {VISITOR_PROFILE_GROUPS.map((group) => (
                    <div key={group.title} className="border-l-2 border-pharma-teal pl-3">
                      <p className="text-sm font-semibold text-pharma-navy">{group.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {group.roles.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-600">
                  Complimentary entry for trade &amp; industry professionals
                </span>
                <Link
                  to="/for-visitors"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-cobalt hover:text-pharma-navy transition-colors"
                >
                  Visitor Information &amp; Pass
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONFERENCE OF KNOWLEDGE & INNOVATION */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <figure className="border border-slate-200 rounded-md overflow-hidden">
                <img
                  src="/assets/images/5-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp"
                  alt="IDMA TNPKSB Conference of Knowledge & Innovation stage"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <figcaption className="px-4 py-2.5 bg-pharma-ice text-xs text-slate-600 border-t border-slate-200">
                  Inaugural &amp; Technical Conference Sessions co-hosted with IDMA TNPKSB
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-pharma-teal">
                Technical Knowledge Track
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
                Conference of Knowledge &amp; Innovation
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Curated in collaboration with the{' '}
                <strong className="text-pharma-navy">{EVENT_DETAILS.associationPartner}</strong>,
                eight structured technical seminars bring regulators, quality directors, and plant
                engineers together on Revised Schedule M readiness, export dossier quality, and
                cleanroom automation.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('visitor')}
                  className="px-5 py-2.5 bg-pharma-navy hover:bg-slate-800 text-white text-sm font-semibold rounded transition-colors"
                >
                  Register for Expo &amp; Seminars
                </button>
                <Link
                  to="/about-us"
                  className="px-5 py-2.5 border border-slate-300 hover:border-pharma-navy text-pharma-navy text-sm font-semibold rounded transition-colors"
                >
                  About IDMA Partnership
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SPONSORSHIP & MSME REIMBURSEMENT PREVIEW */}
      <section className="bg-pharma-navy text-white section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-2">
                Brand Visibility &amp; Government Support
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Sponsorship Tiers &amp; MSME Participation
              </h2>
            </div>
            <Link
              to="/sponsorships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-teal-200 shrink-0"
            >
              View Full Sponsorship Matrix
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bg-white/5 border border-white/15 rounded-md p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Award className="w-5 h-5 text-teal-400" />
                    <span className="text-xs text-slate-300 font-medium">{tier.stallSize}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  <p className="text-xl font-extrabold text-teal-300 mt-1">{tier.priceDisplay}</p>
                  <p className="text-xs text-slate-300 mt-2">
                    Directory Ad: {tier.directoryAd} &middot; {tier.emailPromotions}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('sponsorship')}
                  className="w-full py-2 text-xs font-semibold border border-white/25 hover:border-teal-400 rounded text-white transition-colors"
                >
                  Enquire Tier
                </button>
              </div>
            ))}
          </div>

          <div className="border border-white/15 bg-white/5 rounded-md p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">
                Registered Indian Micro &amp; Small Enterprises: Check PMS Scheme Eligibility
              </p>
              <p className="text-xs text-slate-300 max-w-3xl">
                Eligible Udyam-registered MSMEs may apply for stall rental reimbursement under the
                Ministry of MSME Procurement &amp; Marketing Support (PMS) Scheme (subject to scheme
                norms and prior approval).
              </p>
            </div>
            <Link
              to="/msme-reimbursement"
              className="px-5 py-2.5 bg-pharma-teal-bright hover:bg-teal-600 text-white text-xs font-semibold uppercase tracking-wider rounded shrink-0 transition-colors"
            >
              MSME Reimbursement Guide
            </Link>
          </div>
        </div>
      </section>

      {/* 7. HERITAGE TIMELINE & VERIFIED TESTIMONIALS */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Timeline */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                  Proven Track Record Since 2014
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
                  Twelve Editions Across South India
                </h2>
              </div>
              <Link
                to="/media-coverage"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
              >
                Post-Show Reports &amp; Press
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 pt-8">
              {PAST_EDITIONS.slice(-4).map((ed) => (
                <div key={ed.year} className="space-y-2">
                  <span className="text-xs font-bold text-pharma-teal uppercase tracking-wider">
                    {ed.year}
                  </span>
                  <h3 className="text-base font-bold text-pharma-navy">{ed.dates}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{ed.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic Industry Testimonials */}
          <div className="border-t border-slate-200 pt-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-6">
              Industry Perspectives
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {VERIFIED_TESTIMONIALS.slice(0, 3).map((t) => (
                <blockquote
                  key={t.company}
                  className="border-l-2 border-slate-300 pl-5 flex flex-col justify-between space-y-4"
                >
                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer>
                    <p className="text-sm font-bold text-pharma-navy">{t.company}</p>
                    <p className="text-xs text-slate-500">Verified Past Exhibitor</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. EVENT GALLERY PREVIEW */}
      <section className="bg-pharma-ice section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                Exhibition Floor
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
                Snapshots from Recent Editions
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
            >
              View Complete Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryPreview.map((item) => (
              <figure
                key={item.src}
                className="bg-white border border-slate-200 rounded-md overflow-hidden"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <figcaption className="p-3 text-xs text-slate-600">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. VENUE & FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Venue Card */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal">
                Exhibition Venue
              </p>
              <h2 className="text-2xl font-bold text-pharma-navy">{EVENT_DETAILS.venue}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{EVENT_DETAILS.venueAddress}</p>
              <div className="bg-pharma-ice border border-slate-200 rounded-md p-5 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-pharma-navy">Air-Conditioned Pillarless Halls</p>
                    <p className="text-xs text-slate-600">
                      Equipped with heavy-machinery loading bays, compressed air lines, and dedicated
                      seminar rooms.
                    </p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                  <a
                    href={EVENT_DETAILS.venueMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-pharma-teal hover:underline"
                  >
                    Open Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link to="/for-visitors" className="text-pharma-navy hover:underline">
                    Travel &amp; Access Guide
                  </Link>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal">
                  Quick Reference
                </p>
                <h2 className="text-2xl font-bold text-pharma-navy mt-1">
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion items={FAQS.slice(0, 5)} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION BAND */}
      <section className="bg-pharma-ice py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy">
              Reserve Your Place at PHARMAC SOUTH 2027
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Speak with the Orbit Exhibitions team regarding prime corner stalls, sponsorship
              packages, or group visitor passes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('exhibitor')}
              className="px-6 py-3 bg-pharma-teal-bright hover:bg-teal-600 text-white text-sm font-semibold rounded transition-colors"
            >
              Book Exhibition Stall
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('visitor')}
              className="px-6 py-3 bg-white hover:bg-slate-50 text-pharma-navy border border-slate-300 text-sm font-semibold rounded transition-colors"
            >
              Visitor Pass Enquiry
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
