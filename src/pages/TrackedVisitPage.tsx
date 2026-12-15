import React, { useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Check, ArrowUpRight, Award } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import { EVENT_DETAILS } from '../data/pharmacData';
import { captureAttribution, findExhibitorByQuery } from '../utils/attribution';

const TrackedVisitPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    captureAttribution();
  }, [slug, searchParams]);

  const queryCode = slug || searchParams.get('ex') || searchParams.get('utm_campaign') || '';
  const matchedExhibitor = queryCode ? findExhibitorByQuery(queryCode) : undefined;

  const displayHost =
    matchedExhibitor?.name ||
    (slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : null);

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title={
          displayHost
            ? `VIP Visitor Invitation from ${displayHost} | PHARMAC SOUTH 2027`
            : 'Exhibitor Visitor Invitation Hub | PHARMAC SOUTH 2027'
        }
        description="Pre-register for a complimentary trade visitor pass to PHARMAC SOUTH 2027 (09–10 July 2027, Chennai Trade Centre)."
        canonical={`https://pharmacsouth.com${slug ? `/visit/${slug}` : '/visit'}`}
      />

      <section className="bg-pharma-teal text-white py-10 sm:py-14 border-b border-pharma-teal-dark">
        <div className="editorial-container space-y-4 text-left">
          <p className="editorial-kicker-light inline-flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>Visitor Registration</span>
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold font-heading tracking-tight max-w-3xl leading-[1.12]">
            {displayHost
              ? `${displayHost} Invites You to PHARMAC SOUTH 2027`
              : 'Register for Your Complimentary PHARMAC SOUTH 2027 Visitor Pass'}
          </h1>

          <div className="flex flex-wrap gap-6 text-xs sm:text-sm text-slate-200 pt-1">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-300" />
              {EVENT_DETAILS.dates}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-300" />
              {EVENT_DETAILS.venue}
            </span>
          </div>

          {matchedExhibitor && (
            <p className="text-xs sm:text-sm text-amber-300 font-medium pt-1">
              Host Sector: {matchedExhibitor.sector}
              {matchedExhibitor.stall ? ` · ${matchedExhibitor.stall}` : ''}
            </p>
          )}
        </div>
      </section>

      <section className="bg-pharma-ice section-pad">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 border-t border-slate-300 pt-5">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                What Your Visitor Pass Includes
              </h2>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <span>Full 2-day access to Hall 3 exhibition floor</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <span>Complimentary admission to IDMA (TNPKSB) conference</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <span>Direct B2B meetings with 150+ pharmaceutical, nutraceutical &amp; contract manufacturing exhibitors</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-sm p-6 space-y-3">
              <h3 className="text-base font-bold text-pharma-navy font-heading">
                Exhibiting at PHARMAC SOUTH 2027?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Create your own company&apos;s tracked visitor invitation link and QR badge using
                our Exhibitor Invite Generator.
              </p>
              <Link
                to="/invitegenerator"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-cobalt hover:text-pharma-navy pt-1 transition-colors"
              >
                <span>Open Invite Generator</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InlineRegistrationForm
              formType="visitor"
              allowSwitch={false}
              title="Complete Your Complimentary Visitor Registration"
              subtitle={
                displayHost
                  ? `Invited via ${displayHost}. Complete the form below for express badge confirmation.`
                  : 'Complete the form below for express visitor pass confirmation.'
              }
              submitLabel="Visitor Registration"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrackedVisitPage;
