import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { EXHIBITOR_PAVILIONS, STALL_RATES } from '../../data/pharmacData';

interface ExhibitorPavilionShowcaseProps {
  onOpenExhibitorModal: () => void;
}

export const ExhibitorPavilionShowcase: React.FC<ExhibitorPavilionShowcaseProps> = ({
  onOpenExhibitorModal,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePavilion = EXHIBITOR_PAVILIONS[selectedIndex];

  const handleKeyNavigation = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIndex((idx + 1) % EXHIBITOR_PAVILIONS.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIndex((idx - 1 + EXHIBITOR_PAVILIONS.length) % EXHIBITOR_PAVILIONS.length);
    }
  };

  const handleStep = (direction: 'prev' | 'next') => {
    setSelectedIndex((prev) =>
      direction === 'next'
        ? (prev + 1) % EXHIBITOR_PAVILIONS.length
        : (prev - 1 + EXHIBITOR_PAVILIONS.length) % EXHIBITOR_PAVILIONS.length
    );
  };

  return (
    <section
      aria-labelledby="exhibitor-pavilions-heading"
      className="section-pad bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="editorial-container space-y-10">
        {/* Open Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-kicker">Exhibition Sectors</span>
            <h2
              id="exhibitor-pavilions-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              Across the Complete Pharmaceutical Value Chain
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Shell Space at ₹{STALL_RATES.shellPerSqm.toLocaleString('en-IN')}/sqm and Bare Space at
              ₹{STALL_RATES.barePerSqm.toLocaleString('en-IN')}/sqm (+18% GST).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/for-exhibitors"
              className="text-xs sm:text-sm font-semibold text-pharma-cobalt hover:text-pharma-navy underline underline-offset-4 transition-colors"
            >
              Tariffs &amp; MSME Calculator
            </Link>
            <button
              type="button"
              onClick={onOpenExhibitorModal}
              className="h-10 px-5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold rounded-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Book Stall Space</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile Sector Selector */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">
              {selectedIndex + 1} of {EXHIBITOR_PAVILIONS.length} sectors
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous exhibitor sector"
                className="w-8 h-8 border border-slate-300 rounded-sm bg-white flex items-center justify-center text-pharma-navy"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next exhibitor sector"
                className="w-8 h-8 border border-slate-300 rounded-sm bg-white flex items-center justify-center text-pharma-navy"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {EXHIBITOR_PAVILIONS.map((pav, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={pav.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`shrink-0 px-3 py-2 rounded-sm border text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-pharma-navy text-white border-pharma-navy'
                      : 'bg-pharma-ice text-slate-700 border-slate-200'
                  }`}
                >
                  {pav.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open 12-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          {/* Left 4-Column Quiet Sector List */}
          <nav
            aria-label="Exhibitor sectors"
            className="hidden lg:block lg:col-span-4 divide-y divide-slate-200 border-t border-slate-200"
          >
            {EXHIBITOR_PAVILIONS.map((pav, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={pav.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyNavigation(e, idx)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`w-full py-3.5 pl-3 pr-2 text-left transition-colors border-l-2 ${
                    isSelected
                      ? 'border-pharma-crimson text-pharma-navy font-semibold bg-pharma-warm/60'
                      : 'border-transparent text-slate-600 hover:text-pharma-navy font-medium'
                  }`}
                >
                  <span className="text-[13.5px] leading-snug block">{pav.title}</span>
                </button>
              );
            })}
          </nav>

          {/* Right 8-Column Sector Detail + 4:3 Photograph */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-pharma-cobalt">
                    Sector {selectedIndex + 1} of {EXHIBITOR_PAVILIONS.length}
                  </span>
                  <div className="hidden lg:flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStep('prev')}
                      aria-label="Previous exhibitor sector"
                      className="w-7 h-7 border border-slate-300 rounded-sm bg-white flex items-center justify-center text-pharma-navy hover:border-pharma-navy transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep('next')}
                      aria-label="Next exhibitor sector"
                      className="w-7 h-7 border border-slate-300 rounded-sm bg-white flex items-center justify-center text-pharma-navy hover:border-pharma-navy transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading leading-snug">
                  {activePavilion.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{activePavilion.motive}</p>

                <button
                  type="button"
                  onClick={onOpenExhibitorModal}
                  className="text-xs sm:text-sm font-semibold text-pharma-navy hover:text-pharma-crimson inline-flex items-center gap-1.5 pt-1 transition-colors"
                >
                  <span>Exhibit in this sector</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="md:col-span-6">
                <div className="aspect-[4/3] overflow-hidden bg-pharma-ice rounded-sm">
                  {activePavilion.image ? (
                    <img
                      src={activePavilion.image}
                      alt={`${activePavilion.title} at Pharmac South`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 text-3xl font-semibold">
                      {activePavilion.number}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {activePavilion.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-pharma-cobalt shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
