import React from 'react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS } from '../data/pharmacData';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | PHARMAC SOUTH"
        description="Privacy Policy for PHARMAC SOUTH website and exhibitor/visitor registration services operated by Orbit Exhibitions Pvt. Ltd."
        canonical="https://pharmacsouth.com/privacy-policy"
      />

      <section className="bg-pharma-navy text-white py-12 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
          <p className="text-sm text-slate-300 mt-2">
            Operated by {EVENT_DETAILS.organizer} &middot; PHARMAC SOUTH 2027
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-700 leading-relaxed">
          <p>
            Orbit Exhibitions Pvt. Ltd. (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the
            Organizer&rdquo;) respects the privacy of exhibitors, trade visitors, sponsors, and
            conference delegates using the PHARMAC SOUTH website.
          </p>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">1. Information We Collect</h2>
            <p>
              When you submit a stall booking enquiry, sponsorship request, visitor pass
              registration, or contact form, we collect your name, business email, mobile number,
              company name, designation, city, and enquiry details. Technical attribution parameters
              (such as UTM source/campaign parameters) may be stored in browser session storage to
              attribute exhibitor invitations accurately.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">2. How We Use Information</h2>
            <p>
              Information is used solely to process exhibition stall enquiries, issue visitor
              badges, coordinate IDMA TNPKSB conference participation, and send relevant updates
              about PHARMAC SOUTH. We do not sell personal contact lists to unauthorized third
              parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">3. Contact &amp; Data Requests</h2>
            <p>
              To update or request deletion of your registration details, write to{' '}
              <a href={`mailto:${EVENT_DETAILS.email}`} className="text-pharma-teal underline">
                {EVENT_DETAILS.email}
              </a>{' '}
              or contact {EVENT_DETAILS.organizer} at {EVENT_DETAILS.organizerAddress}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
