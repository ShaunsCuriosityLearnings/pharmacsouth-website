import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Calendar, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../../data/pharmacData';
import { trackCtaClick } from '../../config/analytics';

interface NavbarProps {
  onOpenModal: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navGroups = [
    {
      label: 'About',
      items: [
        { label: 'About PHARMAC SOUTH', to: '/about-us' },
        { label: "Founder's Story", to: '/founders-story' },
        { label: 'Contact Us', to: '/contact-us' },
      ],
    },
    {
      label: 'Exhibitors',
      items: [
        { label: 'For Exhibitors', to: '/for-exhibitors' },
        { label: 'Sponsorships', to: '/sponsorships' },
        { label: 'MSME Reimbursement', to: '/msme-reimbursement' },
        { label: 'Invite Generator', to: '/invitegenerator' },
      ],
    },
    {
      label: 'Visitors',
      items: [
        { label: 'For Visitors', to: '/for-visitors' },
        { label: 'Exhibitor Invite Hub', to: '/visit' },
      ],
    },
    {
      label: 'Media & Insights',
      items: [
        { label: 'Media Coverage', to: '/media-coverage' },
        { label: 'Event Gallery', to: '/gallery' },
        { label: 'Industry Blogs', to: '/blogs' },
      ],
    },
  ];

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
        scrolled ? 'shadow-md' : ''
      }`}
    >
      {/* Top Event Strip */}
      <div className="bg-[#08172B] text-slate-300 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 font-medium text-white shrink-0">
              <Calendar className="w-3.5 h-3.5 text-teal-400" />
              {EVENT_DETAILS.dates}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span className="truncate">{EVENT_DETAILS.venue}</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <span className="text-slate-400">
              Co-hosted with <strong className="text-slate-200 font-medium">IDMA TNPKSB</strong>
            </span>
            <a
              href={EVENT_DETAILS.pdfs.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-300 hover:text-teal-200 font-medium transition-colors"
            >
              Download Brochure (PDF)
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Deep Pharma Navy so pharmac_south_logo.webp is crisp) */}
      <div className="bg-pharma-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/assets/images/pharmac_south_logo.webp"
              alt="PHARMAC SOUTH"
              className="h-9 sm:h-10 w-auto object-contain"
            />
            <span className="hidden xl:inline-block border-l border-white/20 pl-3 text-[11px] uppercase tracking-wider text-slate-300 leading-tight">
              {EVENT_DETAILS.editionLabel}
              <br />
              Chennai, India
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                location.pathname === '/'
                  ? 'text-teal-300 bg-white/5'
                  : 'text-slate-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </Link>

            {navGroups.map((group) => (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === group.label ? null : group.label)
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded transition-colors"
                >
                  {group.label}
                  <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                </button>

                {openDropdown === group.label && (
                  <div className="absolute left-0 top-full pt-1.5 w-56 z-50">
                    <div className="bg-white text-slate-900 rounded-md shadow-xl border border-slate-200 py-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            location.pathname === item.to
                              ? 'bg-pharma-ice text-pharma-teal font-semibold'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-pharma-navy'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleVisitorPass}
              className="px-4 py-2 text-sm font-medium text-white border border-white/25 hover:border-white/50 hover:bg-white/5 rounded transition-colors"
            >
              Visitor Pass
            </button>
            <button
              type="button"
              onClick={handleBookStall}
              className="px-4 py-2 text-sm font-semibold bg-pharma-teal-bright hover:bg-teal-600 text-white rounded transition-colors"
            >
              Book a Stall
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded text-slate-200 hover:text-white hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-pharma-navy border-b border-white/10 text-white max-h-[calc(100vh-100px)] overflow-y-auto">
          <div className="px-4 py-4 space-y-4">
            <Link
              to="/"
              className="block py-2 text-sm font-semibold text-white border-b border-white/10"
            >
              Home
            </Link>

            {navGroups.map((group) => (
              <div key={group.label} className="space-y-1.5 border-b border-white/10 pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                  {group.label}
                </p>
                <div className="grid grid-cols-1 gap-1 pl-2">
                  {group.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block py-1.5 text-sm text-slate-200 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleVisitorPass();
                }}
                className="w-full py-2.5 text-sm font-medium border border-white/30 rounded text-white"
              >
                Visitor Pass
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleBookStall();
                }}
                className="w-full py-2.5 text-sm font-semibold bg-pharma-teal-bright rounded text-white"
              >
                Book a Stall
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
