import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { EVENT_DETAILS } from '../../data/pharmacData';
import { trackCtaClick } from '../../config/analytics';

interface NavbarProps {
  onOpenModal: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about-us', end: false },
  { label: 'Exhibitors', to: '/for-exhibitors', end: false },
  { label: 'Visitors', to: '/for-visitors', end: false },
  { label: 'Media', to: '/media', end: false },
  { label: 'Blogs', to: '/blogs', end: false },
];

const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookStall = () => {
    trackCtaClick('navbar_book_stall', location.pathname);
    onOpenModal('exhibitor');
  };

  const handleVisitorPass = () => {
    trackCtaClick('navbar_visitor_pass', location.pathname);
    onOpenModal('visitor');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_-12px_rgba(11,31,58,0.14)]' : ''
      }`}
    >
      {/* Subtle Top Event Bar */}
      <div className="bg-pharma-navy text-slate-300 text-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="font-semibold text-amber-300 shrink-0">12th Edition</span>
            <span className="text-slate-500">&middot;</span>
            <span className="font-semibold text-white shrink-0">{EVENT_DETAILS.dates}</span>
            <span className="text-slate-500 hidden sm:inline">&middot;</span>
            <span className="hidden sm:inline truncate text-slate-200">
              {EVENT_DETAILS.venue}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0 text-slate-300">
            <a
              href={`mailto:${EVENT_DETAILS.email}`}
              className="hover:text-white transition-colors"
            >
              {EVENT_DETAILS.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-10 h-[82px] sm:h-[90px] flex items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center shrink-0 py-1 animate-logo-to-header"
            aria-label="Pharmac South 2027 Home"
          >
            <img
              src="/assets/images/pharmac_south_logo_light.webp"
              alt="Pharmac South — 12th Edition"
              className="h-14 sm:h-16 md:h-[72px] w-auto object-contain"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center h-full gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative h-full px-3.5 flex items-center text-[13.5px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-pharma-navy font-semibold after:content-[""] after:absolute after:bottom-0 after:inset-x-3.5 after:h-[2px] after:bg-pharma-crimson'
                      : 'text-slate-600 font-medium hover:text-pharma-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Restrained Action Cluster */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={EVENT_DETAILS.pdfs.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-pharma-navy inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-pharma-teal" />
              <span>Brochure</span>
            </a>

            <button
              type="button"
              onClick={handleVisitorPass}
              className="h-9 px-3.5 text-xs font-semibold text-pharma-teal border border-pharma-teal/40 hover:bg-pharma-teal hover:text-white hover:border-pharma-teal rounded-sm bg-white transition-colors"
            >
              Visitor Registration
            </button>

            <button
              type="button"
              onClick={handleBookStall}
              className="h-9 px-4 text-xs font-semibold text-white bg-pharma-crimson hover:bg-pharma-crimson-dark rounded-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Book Stall</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={handleBookStall}
              className="h-8 px-3 text-xs font-semibold text-white bg-pharma-crimson rounded-sm"
            >
              Book Stall
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="w-9 h-9 flex items-center justify-center text-pharma-navy border border-slate-300 rounded-sm bg-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-300 shadow-lg">
          <div className="max-w-[92rem] mx-auto px-4 sm:px-6 py-5 space-y-4">
            <nav aria-label="Mobile navigation" className="divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block py-3 text-sm transition-colors ${
                      isActive
                        ? 'text-pharma-crimson font-semibold'
                        : 'text-pharma-navy font-medium hover:text-pharma-cobalt'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleVisitorPass}
                className="h-10 text-xs font-semibold text-pharma-navy border border-slate-300 rounded-sm bg-white"
              >
                Visitor Registration
              </button>
              <button
                type="button"
                onClick={handleBookStall}
                className="h-10 text-xs font-semibold text-white bg-pharma-crimson rounded-sm"
              >
                Book Stall
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
              <a
                href={EVENT_DETAILS.pdfs.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-pharma-cobalt"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Brochure (PDF)</span>
              </a>
              <Link to="/contact-us" className="font-medium text-slate-600 hover:text-pharma-navy">
                Contact Desk
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
