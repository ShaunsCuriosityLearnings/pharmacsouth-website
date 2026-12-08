import React, { useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Calendar, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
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
    <>
      <SEO
        title={
          displayHost
            ? `VIP Visitor Invitation from ${displayHost} | PHARMAC SOUTH 2027`
            : 'Exhibitor Visitor Invitation Hub | PHARMAC SOUTH 2027'
        }
        description="Pre-register for a complimentary trade visitor pass to PHARMAC SOUTH 2027 (08–09 July 2027, Chennai Trade Centre)."
        canonical={`https://pharmacsouth.com${slug ? `/visit/${slug}` : '/visit'}`}
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Official Trade Visitor Invitation
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl leading-tight">
            {displayHost
              ? `${displayHost} Invites You to PHARMAC SOUTH 2027`
              : 'Register for Your Complimentary PHARMAC SOUTH 2027 Visitor Pass'}
          </h1>
          <div className="flex flex-wrap gap-6 text-sm text-slate-300 pt-1">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-400" />
              {EVENT_DETAILS.dates}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" />
              {EVENT_DETAILS.venue}
            </span>
          </div>
          {matchedExhibitor?.stall && (
            <p className="inline-block px-3.5 py-1.5 bg-white/10 border border-white/20 rounded text-xs font-semibold text-teal-300">
              Meet {matchedExhibitor.name} at {matchedExhibitor.stall}
            </p>
          )}
        </div>
      </section>

      <section className="bg-pharma-ice section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-md p-6 space-y-4">
              <h2 className="text-lg font-bold text-pharma-navy">What Your Visitor Pass Includes</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                  <span>Full 2-day access to Hall 3A &amp; 3B exhibition floor</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                  <span>Complimentary admission to IDMA TNPKSB technical seminars</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pharma-teal shrink-0 mt-0.5" />
                  <span>Direct B2B meetings with 200+ machinery, CDMO &amp; API exhibitors</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-md p-6 space-y-3">
              <h3 className="text-sm font-bold text-pharma-navy">
                Exhibiting at PHARMAC SOUTH 2027?
              </h3>
              <p className="text-xs text-slate-600">
                Create your own company&apos;s tracked visitor invitation link and QR badge using our
                Exhibitor Invite Generator.
              </p>
              <Link
                to="/invitegenerator"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-teal hover:underline"
              >
                Open Invite Generator
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InlineRegistrationForm
              formType="visitor"
              title="Complete Your Complimentary Visitor Registration"
              subtitle={
                displayHost
                  ? `Invited via ${displayHost}. Complete the form below for express badge confirmation.`
                  : 'Complete the form below for express visitor pass confirmation.'
              }
              submitLabel="Claim Complimentary Visitor Pass"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default TrackedVisitPage;
