import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { VERIFIED_TESTIMONIALS } from '../../data/pharmacData';

interface TestimonialsCarouselProps {
  onOpenExhibitorModal?: () => void;
}

const CARDS_PER_PAGE = 3;

function getCompanyInitials(company: string): string {
  const words = company
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'PS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  onOpenExhibitorModal,
}) => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(VERIFIED_TESTIMONIALS.length / CARDS_PER_PAGE);
  const visibleTestimonials = VERIFIED_TESTIMONIALS.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const handleStep = (dir: 'prev' | 'next') => {
    setPage((prev) =>
      dir === 'next' ? (prev + 1) % totalPages : (prev - 1 + totalPages) % totalPages
    );
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="section-pad bg-pharma-ice text-slate-900 border-b border-slate-200/80"
    >
      <div className="editorial-container space-y-10">
        {/* Section Header + Pagination Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <span className="editorial-kicker">Exhibitor Voices</span>
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              Trusted Across 11 Completed Editions
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-auto">
            {onOpenExhibitorModal && (
              <button
                type="button"
                onClick={onOpenExhibitorModal}
                className="text-xs font-semibold text-pharma-crimson hover:text-pharma-crimson-dark underline underline-offset-4 mr-1"
              >
                Exhibit With Us &rarr;
              </button>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous testimonials"
                className="w-9 h-9 border border-slate-300 rounded-full bg-white hover:border-pharma-navy text-pharma-navy flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next testimonials"
                className="w-9 h-9 border border-slate-300 rounded-full bg-white hover:border-pharma-navy text-pharma-navy flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-slate-500 pl-1 tabular-nums">
                {page + 1} / {totalPages}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.company}
              className="bg-white rounded-xl border border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(11,31,58,0.08)] p-6 sm:p-7 flex flex-col justify-between text-left"
            >
              <div>
                {/* Top Row: 5 Stars + Subtle Quote Mark */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((starIndex) => (
                      <Star
                        key={starIndex}
                        className="w-4 h-4 text-amber-500 fill-amber-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="w-7 h-7 text-slate-200 fill-slate-100 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {/* Quote Body */}
                <p className="mt-5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              {/* Footer: Divider + Initials Avatar + Company */}
              <div className="border-t border-slate-100 pt-4 mt-6 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-pharma-ice text-pharma-navy font-semibold text-xs flex items-center justify-center shrink-0 border border-slate-200/70"
                  aria-hidden="true"
                >
                  {getCompanyInitials(item.company)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-pharma-navy font-heading leading-snug truncate">
                    {item.company}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Returning Exhibitor &middot; Pharmac South
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
