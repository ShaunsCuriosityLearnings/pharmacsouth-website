import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { MEDIA_ITEMS } from '../../data/pharmacData';

interface PastExhibitionGalleryProps {
  onOpenModal?: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
  className?: string;
}

export const PastExhibitionGallery: React.FC<PastExhibitionGalleryProps> = ({
  onOpenModal,
  className = '',
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Exhibition Floor', 'Conference', 'Venue & Entrance'];

  const filteredImages =
    selectedCategory === 'All'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((img) => img.category === selectedCategory);

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + MEDIA_ITEMS.length) % MEDIA_ITEMS.length);
    }
  };

  const handleNextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % MEDIA_ITEMS.length);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null && !isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setIsModalOpen(false);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') handlePrevPhoto();
        if (e.key === 'ArrowRight') handleNextPhoto();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, isModalOpen]);

  const previewItems = MEDIA_ITEMS.slice(0, 4);

  return (
    <section className={`section-pad bg-white border-t border-slate-200 text-slate-900 ${className}`}>
      <div className="editorial-container space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <span className="editorial-kicker">Photographic Archive</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading">
              Scenes from Chennai Trade Centre &amp; IDMA Seminars
            </h2>
            <p className="text-sm text-slate-600">
              Verified photographic documentation across inaugural sessions, packed technical
              seminars, and pharmaceutical engineering showcases.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="h-9 px-4 bg-white border border-slate-300 hover:border-pharma-navy text-xs font-mono font-semibold uppercase tracking-wider text-pharma-navy transition-colors"
            >
              Contact Sheet ({MEDIA_ITEMS.length})
            </button>
            <Link
              to="/media"
              className="h-9 px-4 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Press &amp; Media</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 4-Frame Editorial Contact Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
          {previewItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group bg-pharma-ice border border-slate-200 hover:border-pharma-navy text-left flex flex-col transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 bg-pharma-deep/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between bg-white w-full">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-pharma-cobalt font-semibold">{item.category}</span>
                  <span className="text-slate-400">FIG. 0{idx + 1}</span>
                </div>
                <p className="text-xs font-medium text-slate-700 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Archive Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-pharma-deep/85 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden border border-slate-300 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 w-full bg-pharma-crimson" aria-hidden="true" />
            <div className="px-6 py-4 bg-pharma-navy text-white flex items-center justify-between gap-4">
              <div className="text-left">
                <h3 className="text-base font-bold font-heading">
                  Pharmac South Photographic Archive
                </h3>
                <p className="text-xs font-mono text-slate-300">
                  {filteredImages.length} VERIFIED PLATES
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-white border border-white/15"
                aria-label="Close gallery"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-3 bg-pharma-ice border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                      selectedCategory === cat
                        ? 'bg-pharma-navy text-white border-pharma-navy'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {onOpenModal && (
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    onOpenModal('visitor');
                  }}
                  className="px-3.5 py-1.5 bg-pharma-crimson hover:bg-pharma-crimson-dark text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Claim Visitor Pass
                </button>
              )}
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredImages.map((item) => {
                const fullIdx = MEDIA_ITEMS.findIndex((m) => m.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(fullIdx)}
                    className="group bg-white overflow-hidden border border-slate-200 hover:border-pharma-navy text-left flex flex-col transition-colors"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <p className="p-2.5 text-[11px] font-medium text-slate-700 line-clamp-2">
                      {item.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && MEDIA_ITEMS[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[110] bg-pharma-deep/95 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white pb-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                {MEDIA_ITEMS[lightboxIndex].category} &middot; PLATE {lightboxIndex + 1} /{' '}
                {MEDIA_ITEMS.length}
              </span>
              <p className="text-sm font-medium text-slate-100 mt-0.5">
                {MEDIA_ITEMS[lightboxIndex].caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-white border border-white/20"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl max-h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={MEDIA_ITEMS[lightboxIndex].src}
              alt={MEDIA_ITEMS[lightboxIndex].caption}
              className="max-w-full max-h-[78vh] object-contain border border-white/10"
            />
            <button
              type="button"
              onClick={handlePrevPhoto}
              className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-pharma-navy/90 hover:bg-pharma-crimson text-white flex items-center justify-center border border-white/25 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextPhoto}
              className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-pharma-navy/90 hover:bg-pharma-crimson text-white flex items-center justify-center border border-white/25 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
