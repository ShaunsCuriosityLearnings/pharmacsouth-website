import React from 'react';
import { Phone, Mail, MapPin, Building2, FileText, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import { EVENT_DETAILS } from '../data/pharmacData';

const ContactUsPage: React.FC = () => {
  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Contact Us | Orbit Exhibitions & PHARMAC SOUTH Secretariat"
        description="Contact Orbit Exhibitions Pvt. Ltd. for PHARMAC SOUTH 2027 stall bookings, sponsorships, visitor passes, or IDMA conference coordination."
        canonical="https://pharmacsouth.com/contact-us"
      />

      <section className="bg-pharma-teal text-white py-10 sm:py-14 border-b border-pharma-teal-dark">
        <div className="editorial-container space-y-3 text-left">
          <p className="editorial-kicker-light">Secretariat &amp; Venue Desk</p>
          <h1 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight">
            Contact Orbit Exhibitions
          </h1>
          <p className="text-sm sm:text-base text-teal-50/95 max-w-2xl leading-relaxed">
            Reach our team for Hall 3A &amp; 3B floor plans, custom stall proposals, sponsorship
            deliverables, or media accreditation.
          </p>
        </div>
      </section>

      <section className="bg-pharma-ice section-pad">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 border-t border-slate-300 pt-5">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                Organizer Headquarters
              </h2>
              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-pharma-navy">{EVENT_DETAILS.organizer}</p>
                    <p className="text-slate-700 mt-0.5 leading-relaxed text-xs sm:text-sm">
                      {EVENT_DETAILS.organizerAddress}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm">
                  <Phone className="w-4 h-4 text-pharma-teal shrink-0" />
                  <a
                    href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-pharma-navy hover:text-pharma-crimson transition-colors tabular-nums"
                  >
                    {EVENT_DETAILS.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm">
                  <Mail className="w-4 h-4 text-pharma-teal shrink-0" />
                  <a
                    href={`mailto:${EVENT_DETAILS.email}`}
                    className="font-semibold text-pharma-navy hover:text-pharma-crimson transition-colors"
                  >
                    {EVENT_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-300 pt-5">
              <h2 className="text-lg font-bold text-pharma-navy font-heading">
                Exhibition Venue
              </h2>
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-pharma-crimson shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <p className="font-semibold text-pharma-navy">{EVENT_DETAILS.venue}</p>
                  <p className="text-slate-700 leading-relaxed">{EVENT_DETAILS.venueAddress}</p>
                  <p className="text-xs font-semibold text-pharma-teal">
                    {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.timings}
                  </p>
                  <a
                    href={EVENT_DETAILS.venueMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-pharma-navy hover:text-pharma-crimson inline-flex items-center gap-1 pt-1"
                  >
                    <span>Open Venue on Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-300 pt-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                Official Downloads
              </h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href={EVENT_DETAILS.pdfs.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-3.5 bg-white border border-slate-300 hover:border-pharma-teal rounded-sm text-xs font-semibold text-pharma-navy hover:text-pharma-teal inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-pharma-teal" />
                  <span>Brochure (PDF)</span>
                </a>
                <a
                  href={EVENT_DETAILS.pdfs.postShowReport2026}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-3.5 bg-white border border-slate-300 hover:border-pharma-teal rounded-sm text-xs font-semibold text-pharma-navy hover:text-pharma-teal inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-pharma-teal" />
                  <span>2026 Post-Show Report</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InlineRegistrationForm
              formType="contact"
              title="Send a Direct Enquiry"
              subtitle="Our Mumbai and Chennai coordination teams respond within one business day."
              submitLabel="Send Message"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage;
