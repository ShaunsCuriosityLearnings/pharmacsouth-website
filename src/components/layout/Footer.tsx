import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, FileText, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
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
    <footer className="bg-pharma-navy text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Venue */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/assets/images/pharmac_south_logo.webp"
                alt="PHARMAC SOUTH"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {EVENT_DETAILS.editionLabel} — South India&apos;s premier pharmaceutical,
              nutraceutical, formulation, and allied manufacturing exhibition organized by{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.organizer}</span> in
              association with{' '}
              <span className="text-white font-medium">{EVENT_DETAILS.associationPartner}</span>.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{EVENT_DETAILS.venue}</p>
                  <p className="text-xs text-slate-400">{EVENT_DETAILS.venueAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {EVENT_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={`mailto:${EVENT_DETAILS.email}`}
                  className="hover:text-white transition-colors"
                >
                  {EVENT_DETAILS.email}
                </a>
              </div>
            </div>
          </div>

          {/* Exhibition Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Exhibition
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about-us" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/founders-story" className="hover:text-white transition-colors">
                  Founder&apos;s Story
                </Link>
              </li>
              <li>
                <Link to="/for-exhibitors" className="hover:text-white transition-colors">
                  For Exhibitors
                </Link>
              </li>
              <li>
                <Link to="/for-visitors" className="hover:text-white transition-colors">
                  For Visitors
                </Link>
              </li>
              <li>
                <Link to="/sponsorships" className="hover:text-white transition-colors">
                  Sponsorships
                </Link>
              </li>
              <li>
                <Link to="/msme-reimbursement" className="hover:text-white transition-colors">
                  MSME Reimbursement
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Downloads */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Resources &amp; Downloads
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/media-coverage" className="hover:text-white transition-colors">
                  Media Coverage
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Event Gallery
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition-colors">
                  Industry Blogs
                </Link>
              </li>
              <li>
                <Link to="/invitegenerator" className="hover:text-white transition-colors">
                  Exhibitor Invite Generator
                </Link>
              </li>
              <li>
                <a
                  href={EVENT_DETAILS.pdfs.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-teal-300 hover:text-teal-200 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Event Brochure (PDF)
                </a>
              </li>
              <li>
                <a
                  href={EVENT_DETAILS.pdfs.postShowReport2026}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-teal-300 hover:text-teal-200 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Post-Show Report 2026 (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter & Quick CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Exhibition Updates
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive floor plan updates, IDMA TNPKSB conference agendas, and visitor registration
              notices.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Work email address"
                  aria-label="Work email address for updates"
                  className="w-full px-3 py-2 text-sm bg-white/5 border border-white/15 rounded text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-3.5 py-2 bg-pharma-teal-bright hover:bg-teal-600 text-white rounded text-sm font-medium shrink-0 disabled:opacity-60 transition-colors"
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
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('exhibitor')}
                className="w-full py-2 px-4 text-xs font-semibold uppercase tracking-wider border border-white/25 hover:border-teal-400 text-white rounded transition-colors"
              >
                Request Floor Plan &amp; Stall Quote
              </button>
            </div>
          </div>
        </div>

        {/* Organizer Address & Bottom Legal Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} PHARMAC SOUTH &middot; Organized by{' '}
              {EVENT_DETAILS.organizer}. All rights reserved.
            </p>
            <p className="text-slate-500">Organizer HQ: {EVENT_DETAILS.organizerAddress}</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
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
