import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Minus, PhoneCall, Mail, ArrowUpRight } from 'lucide-react';
import { EVENT_DETAILS, FaqItem } from '../../data/pharmacData';

interface FaqAccordionProps {
  items: FaqItem[];
  onOpenModal?: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
  title?: string;
  subtitle?: string;
  categories?: string[];
  bgClassName?: string;
}

const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  onOpenModal: _onOpenModal,
  title = 'Frequently Asked Questions',
  subtitle = 'Key details on stall tariffs, trade admission policy, MSME PMS eligibility, and Chennai Trade Centre logistics.',
  categories = ['All', 'Venue & Timings', 'Exhibitors', 'Visitors', 'General'],
  bgClassName = 'bg-white',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = items.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className={`section-pad ${bgClassName} border-t border-slate-200`}>
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 4-Column Heading & Secretariat */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <div className="space-y-2">
            <span className="editorial-kicker">Exhibition Guide</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight">
              {title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{subtitle}</p>
          </div>

          <div className="bg-pharma-teal text-white rounded-sm p-6 space-y-4 shadow-sm">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white font-heading">
                Secretariat Helpdesk
              </h3>
              <p className="text-xs sm:text-[13px] text-teal-50/90 leading-relaxed">
                Contact Orbit Exhibitions directly for floor plans, MSME documentation, or visitor
                assistance.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/20 text-xs sm:text-[13px] text-white">
              <a
                href={`tel:${EVENT_DETAILS.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-amber-300 transition-colors tabular-nums"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="font-semibold">{EVENT_DETAILS.phone}</span>
              </a>
              <a
                href={`mailto:${EVENT_DETAILS.email}`}
                className="flex items-center gap-2 hover:text-amber-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="font-semibold">{EVENT_DETAILS.email}</span>
              </a>
            </div>

            <Link
              to="/contact-us"
              className="w-full h-10 bg-white hover:bg-teal-50 text-pharma-teal text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Contact Secretariat</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right 8-Column Filter & Hairline Accordion */}
        <div className="lg:col-span-8 space-y-5 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setOpenIndex(0);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium border rounded-sm transition-colors ${
                    selectedCategory === cat
                      ? 'bg-pharma-teal text-white border-pharma-teal'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-teal hover:text-pharma-teal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search questions"
                className="w-full h-9 pl-9 pr-3 bg-white border border-slate-300 rounded-sm text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-pharma-navy"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-4 text-left group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-pharma-navy group-hover:text-pharma-cobalt font-heading transition-colors">
                      {item.q}
                    </span>
                    <span className="shrink-0 mt-0.5 text-slate-500">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-pharma-crimson" />
                      ) : (
                        <Plus className="w-4 h-4 text-pharma-navy" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-prose">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="py-8 text-center text-xs text-slate-500">
                No matching questions found. Write directly to{' '}
                <a
                  href={`mailto:${EVENT_DETAILS.email}`}
                  className="text-pharma-cobalt font-semibold underline"
                >
                  {EVENT_DETAILS.email}
                </a>
                .
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
