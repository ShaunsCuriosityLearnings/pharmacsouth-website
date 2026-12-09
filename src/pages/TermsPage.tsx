import React from 'react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS } from '../data/pharmacData';

const TermsPage: React.FC = () => {
  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Terms & Conditions | PHARMAC SOUTH"
        description="Terms and Conditions governing participation, visitor entry, and website usage for PHARMAC SOUTH 2027."
        canonical="https://pharmacsouth.com/terms-and-conditions"
      />

      <section className="bg-pharma-warm border-b border-slate-200 py-12 sm:py-16">
        <div className="editorial-container space-y-2 text-left">
          <span className="editorial-kicker">Participation Guidelines</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-pharma-navy font-heading">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {EVENT_DETAILS.brandName} &middot; {EVENT_DETAILS.organizer}
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="editorial-container text-left">
          <div className="max-w-3xl space-y-8 text-sm sm:text-base text-slate-700 leading-[1.75]">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                1. Trade Exhibition Admission
              </h2>
              <p>
                PHARMAC SOUTH is strictly a B2B trade exhibition. Admission is reserved for verified
                industry professionals (18+ years), manufacturers, buyers, regulators, and
                healthcare trade visitors. The Organizer reserves the right to verify credentials at
                registration desks at {EVENT_DETAILS.venue}.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                2. Stall Bookings &amp; Commercial Tariffs
              </h2>
              <p>
                Published website tariffs (Shell Space ₹11,500/sqm and Bare Space ₹11,000/sqm, plus
                18% GST) are standard reference rates. Final allotment, corner premiums, electrical
                load charges, and payment schedules are governed exclusively by the formal Exhibitor
                Space Contract issued by {EVENT_DETAILS.organizer}.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                3. MSME PMS Scheme Disclaimer
              </h2>
              <p>
                Any MSME reimbursement figures shown on this website are indicative estimates based
                on general Ministry of MSME Procurement &amp; Marketing Support (PMS) scheme
                guidelines. Reimbursement approval, eligibility, and disbursement remain at the sole
                discretion of the Ministry of MSME / Government of India.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                4. Schedule &amp; Force Majeure
              </h2>
              <p>
                While dates are scheduled for {EVENT_DETAILS.dates}, the Organizer reserves the
                right to modify hall layouts, seminar timings, or operational guidelines as required
                by venue or statutory authorities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
