import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS } from '../data/pharmacData';

const FoundersStoryPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Founder's Story | Rupen Vikamsey & Orbit Exhibitions | PHARMAC SOUTH"
        description="The story behind PHARMAC SOUTH and Orbit Exhibitions — bridging South India's pharmaceutical manufacturers, CDMOs, and technology providers since 2014."
        canonical="https://pharmacsouth.com/founders-story"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Leadership &amp; Origin
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl">Founder&apos;s Story</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Why Orbit Exhibitions Pvt. Ltd. built a dedicated pharmaceutical manufacturing trade
            platform in South India.
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Portrait Column */}
            <div className="md:col-span-4 space-y-4">
              <div className="border border-slate-200 rounded-md overflow-hidden bg-pharma-ice">
                <img
                  src="/assets/images/rajeev_singh.webp"
                  alt={EVENT_DETAILS.founderName}
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>
              <div className="border-t border-slate-200 pt-3">
                <h2 className="text-lg font-bold text-pharma-navy">{EVENT_DETAILS.founderName}</h2>
                <p className="text-xs text-slate-600 mt-0.5">{EVENT_DETAILS.founderTitle}</p>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="md:col-span-8 space-y-5 text-slate-700 text-base leading-relaxed">
              <p className="text-lg font-medium text-pharma-navy leading-relaxed">
                &ldquo;South India&apos;s pharmaceutical plants needed a dedicated regional stage
                where engineering teams, contract manufacturers, and regulators could work
                face-to-face without flying halfway across the country.&rdquo;
              </p>

              <p>
                When Orbit Exhibitions Pvt. Ltd. conceived PHARMAC SOUTH in 2014, most major Indian
                pharmaceutical machinery and formulation exhibitions were concentrated exclusively in
                Western and Northern India. Yet Tamil Nadu, Puducherry, Karnataka, Andhra Pradesh,
                and Telangana were rapidly scaling sterile injectables, nutraceutical formulations,
                and export-oriented API plants.
              </p>

              <p>
                Working closely with state chapters of the Indian Drug Manufacturers&apos;
                Association (IDMA), {EVENT_DETAILS.founderName} structured PHARMAC SOUTH around two
                non-negotiable principles: practical B2B machinery and CDMO sourcing on the
                exhibition floor, paired with rigorous technical knowledge exchange in the seminar
                hall.
              </p>

              <p>
                Over twelve editions—from Chennai and Bengaluru to Hyderabad—PHARMAC SOUTH has
                evolved alongside India&apos;s regulatory landscape. Heading into the 13th Edition on{' '}
                <strong className="text-pharma-navy">{EVENT_DETAILS.dates}</strong> at Chennai Trade
                Centre, the exhibition continues to prioritize Revised Schedule M readiness, clean
                utilities, and regional supply-chain resilience.
              </p>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-teal hover:underline"
                >
                  About PHARMAC SOUTH
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-pharma-navy hover:underline"
                >
                  Contact the Secretariat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FoundersStoryPage;
