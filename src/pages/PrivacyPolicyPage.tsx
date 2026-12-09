import React from 'react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS } from '../data/pharmacData';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Privacy Policy | PHARMAC SOUTH"
        description="Privacy Policy for PHARMAC SOUTH website and exhibitor/visitor registration services operated by Orbit Exhibitions Pvt. Ltd."
        canonical="https://pharmacsouth.com/privacy-policy"
      />

      <section className="bg-pharma-warm border-b border-slate-200 py-12 sm:py-16">
        <div className="editorial-container space-y-2 text-left">
          <span className="editorial-kicker">Legal &amp; Governance</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-pharma-navy font-heading">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Operated by {EVENT_DETAILS.organizer} &middot; PHARMAC SOUTH 2027
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="editorial-container text-left">
          <div className="max-w-3xl space-y-8 text-sm sm:text-base text-slate-700 leading-[1.75]">
            <p className="font-medium text-pharma-navy">
              Orbit Exhibitions Pvt. Ltd. (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the
              Organizer&rdquo;) respects the privacy of exhibitors, trade visitors, sponsors, and
              conference delegates using the PHARMAC SOUTH website.
            </p>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                1. Information We Collect
              </h2>
              <p>
                When you submit a stall booking enquiry, sponsorship request, visitor pass
                registration, or contact form, we collect your name, business email, mobile number,
                company name, designation, city, and enquiry details. Technical attribution
                parameters (such as UTM source/campaign parameters) may be stored in browser session
                storage to attribute exhibitor invitations accurately.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                2. How We Use Information
              </h2>
              <p>
                Information is used solely to process exhibition stall enquiries, issue visitor
                badges, coordinate IDMA (TNPKSB) conference participation, and send relevant updates
                about PHARMAC SOUTH. We do not sell personal contact lists to unauthorized third
                parties.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                3. Contact &amp; Data Requests
              </h2>
              <p>
                To update or request deletion of your registration details, write to{' '}
                <a
                  href={`mailto:${EVENT_DETAILS.email}`}
                  className="text-pharma-cobalt font-semibold underline"
                >
                  {EVENT_DETAILS.email}
                </a>{' '}
                or contact {EVENT_DETAILS.organizer} at {EVENT_DETAILS.organizerAddress}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
