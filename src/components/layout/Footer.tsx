import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { EVENT_DETAILS } from '../../data/pharmacData';
import { submitLead } from '../../services/leadService';
import { isValidEmail } from '../../utils/validation';

interface FooterProps {
  onOpenModal: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!isValidEmail(newsletterEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid work email address.' });
      return;
    }

    setSubmitting(true);
    const result = await submitLead({
      formType: 'newsletter',
      firstName: 'Newsletter',
      lastName: 'Subscriber',
      mobile: '0000000000',
      email: newsletterEmail.trim(),
      message: 'Footer newsletter subscription',
    });
    setSubmitting(false);

    if (result.success) {
      setStatus({ type: 'success', text: 'Subscribed for PHARMAC SOUTH 2027 updates.' });
      setNewsletterEmail('');
    } else {
      setStatus({
        type: 'error',
        text: result.error || `Unable to subscribe right now. Email ${EVENT_DETAILS.email}`,
      });
    }
  };

  return (
    <footer className="bg-pharma-deep text-slate-300 border-t border-white/10">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10 text-left">
          {/* Brand & Venue */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/assets/images/pharmac_south_logo_dark.webp"
                alt="PHARMAC SOUTH — 12th Edition"
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {EVENT_DETAILS.dates} &middot; South India&apos;s premier Pharmaceutical,
              Nutraceutical &amp; Contract Manufacturing Exhibition organized by{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.organizer}</span> in
              association with{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.associationPartner}</span>.
            </p>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold">{EVENT_DETAILS.venue}</p>
                  <p className="text-slate-400 mt-0.5">{EVENT_DETAILS.venueAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a
                  href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {EVENT_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a
                  href={`mailto:${EVENT_DETAILS.email}`}
                  className="hover:text-white transition-colors"
                >
                  {EVENT_DETAILS.email}
                </a>
              </div>
            </div>
          </div>

          {/* Exhibition */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Exhibition
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about-us" className="text-slate-300 hover:text-white transition-colors">
                  About &amp; Founder
                </Link>
              </li>
              <li>
                <Link to="/for-exhibitors" className="text-slate-300 hover:text-white transition-colors">
                  For Exhibitors
                </Link>
              </li>
              <li>
                <Link to="/for-visitors" className="text-slate-300 hover:text-white transition-colors">
                  For Visitors
                </Link>
              </li>
              <li>
                <Link to="/collaborate" className="text-slate-300 hover:text-white transition-colors">
                  Collaborate
                </Link>
              </li>
              <li>
                <Link to="/media" className="text-slate-300 hover:text-white transition-colors">
                  Media &amp; Press
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-slate-300 hover:text-white transition-colors">
                  Industry Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Resources &amp; Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={EVENT_DETAILS.pdfs.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Official Brochure (PDF)
                </a>
              </li>
              <li>
                <a
                  href={EVENT_DETAILS.pdfs.postShowReport2026}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  2026 Post-Show Report (PDF)
                </a>
              </li>
              <li>
                <Link to="/visit" className="text-slate-300 hover:text-white transition-colors">
                  VIP Visitor Invite Hub
                </Link>
              </li>
              <li>
                <Link to="/invitegenerator" className="text-slate-300 hover:text-white transition-colors">
                  Exhibitor Invite Generator
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-slate-300 hover:text-white transition-colors">
                  Contact Secretariat
                </Link>
              </li>
            </ul>
          </div>

          {/* Trade Briefings */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Exhibition Updates
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive floor plan releases, IDMA (TNPKSB) seminar agendas, and visitor registration
              notices.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Work email address"
                  aria-label="Work email address for updates"
                  className="w-full h-10 px-3 text-xs bg-white/5 border border-white/20 rounded-l-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-10 px-3.5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-r-sm shrink-0 disabled:opacity-60 transition-colors flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status && (
                <p
                  className={`text-xs flex items-start gap-1.5 ${
                    status.type === 'success' ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </p>
              )}
            </form>

            <div className="pt-1 flex items-center justify-between text-xs text-slate-400">
              <button
                type="button"
                onClick={() => onOpenModal('exhibitor')}
                className="text-white hover:text-amber-400 font-medium transition-colors"
              >
                Request Stall Quote &rarr;
              </button>
              <div className="flex items-center gap-3">
                <a
                  href={EVENT_DETAILS.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={EVENT_DETAILS.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400 text-left">
          <div className="space-y-1">
            <p className="text-slate-300">
              &copy; {new Date().getFullYear()} PHARMAC SOUTH &middot; Organized by{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.organizer}</span>. All rights
              reserved.
            </p>
            <p className="text-slate-500">Headquarters: {EVENT_DETAILS.organizerAddress}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact-us" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
