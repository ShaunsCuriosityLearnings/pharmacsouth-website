import React from 'react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS } from '../data/pharmacData';

const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions | PHARMAC SOUTH"
        description="Terms and Conditions governing participation, visitor entry, and website usage for PHARMAC SOUTH 2027."
        canonical="https://pharmacsouth.com/terms-and-conditions"
      />

      <section className="bg-pharma-navy text-white py-12 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold">Terms &amp; Conditions</h1>
          <p className="text-sm text-slate-300 mt-2">
            {EVENT_DETAILS.brandName} &middot; {EVENT_DETAILS.organizer}
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">1. Trade Exhibition Admission</h2>
            <p>
              PHARMAC SOUTH is strictly a B2B trade exhibition. Admission is reserved for verified
              industry professionals, manufacturers, buyers, regulators, and healthcare trade
              visitors. The Organizer reserves the right to verify credentials at registration desks
              at {EVENT_DETAILS.venue}.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">
              2. Stall Bookings &amp; Commercial Tariffs
            </h2>
            <p>
              Published website tariffs (Shell Space ₹11,500/sqm and Bare Space ₹11,000/sqm, plus
              18% GST) are standard reference rates. Final allotment, corner premiums, electrical
              load charges, and payment schedules are governed exclusively by the formal Exhibitor
              Space Contract issued by {EVENT_DETAILS.organizer}.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">3. MSME PMS Scheme Disclaimer</h2>
            <p>
              Any MSME reimbursement figures shown on this website are indicative estimates based on
              general Ministry of MSME Procurement &amp; Marketing Support (PMS) scheme guidelines.
              Reimbursement approval, eligibility, and disbursement remain at the sole discretion of
              the Ministry of MSME / Government of India.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-pharma-navy">4. Schedule &amp; Force Majeure</h2>
            <p>
              While dates are scheduled for {EVENT_DETAILS.dates}, the Organizer reserves the right
              to modify hall layouts, seminar timings, or operational guidelines as required by venue
              or statutory authorities.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsPage;
