import React from 'react';
import { Phone, Mail, MapPin, Building2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import InlineRegistrationForm from '../components/common/InlineRegistrationForm';
import { EVENT_DETAILS } from '../data/pharmacData';

const ContactUsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us | Orbit Exhibitions & PHARMAC SOUTH Secretariat"
        description="Contact Orbit Exhibitions Pvt. Ltd. for PHARMAC SOUTH 2027 stall bookings, sponsorships, visitor passes, or IDMA conference coordination."
        canonical="https://pharmacsouth.com/contact-us"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Secretariat &amp; Sales Desk
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Contact Us</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Reach the Orbit Exhibitions Pvt. Ltd. team for floor plans, custom stall proposals,
            sponsorship deliverables, and media accreditation.
          </p>
        </div>
      </section>

      <section className="bg-pharma-ice section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-md p-6 space-y-5">
              <h2 className="text-lg font-bold text-pharma-navy border-b border-slate-200 pb-3">
                Organizer Headquarters
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-pharma-navy">{EVENT_DETAILS.organizer}</p>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      {EVENT_DETAILS.organizerAddress}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-pharma-teal shrink-0" />
                  <a
                    href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-pharma-navy hover:text-pharma-teal"
                  >
                    {EVENT_DETAILS.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-pharma-teal shrink-0" />
                  <a
                    href={`mailto:${EVENT_DETAILS.email}`}
                    className="font-semibold text-pharma-navy hover:text-pharma-teal"
                  >
                    {EVENT_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-md p-6 space-y-3">
              <h2 className="text-lg font-bold text-pharma-navy border-b border-slate-200 pb-3">
                Exhibition Venue
              </h2>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-pharma-teal shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-pharma-navy">{EVENT_DETAILS.venue}</p>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    {EVENT_DETAILS.venueAddress}
                  </p>
                  <p className="text-xs font-semibold text-pharma-teal mt-2">
                    {EVENT_DETAILS.dates} &middot; {EVENT_DETAILS.timings}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InlineRegistrationForm
              formType="contact"
              title="Send a Direct Enquiry"
              subtitle="Our Mumbai & Chennai coordination teams respond within one business day."
              submitLabel="Send Message"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUsPage;
