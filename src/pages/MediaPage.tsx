import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FileText,
  Play,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import {
  MEDIA_ITEMS,
  MEDIA_VIDEOS,
  MEDIA_COVERAGE_DATA,
  PAST_EDITIONS,
  EVENT_DETAILS,
} from '../data/pharmacData';

type MediaTab = 'all' | 'Exhibition Floor' | 'Conference' | 'Venue & Entrance' | 'videos' | 'press';

const MediaPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const editionFilter = searchParams.get('edition');
  const [activeTab, setActiveTab] = useState<MediaTab>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const matchedEditionMeta = editionFilter
    ? PAST_EDITIONS.find((ed) => ed.year === editionFilter)
    : undefined;

  const basePhotos =
    activeTab === 'all'
      ? MEDIA_ITEMS
      : activeTab === 'Exhibition Floor' ||
        activeTab === 'Conference' ||
        activeTab === 'Venue & Entrance'
      ? MEDIA_ITEMS.filter((i) => i.category === activeTab)
      : [];

  // When navigated from a specific year in TrackRecordAlbums, highlight that edition's cover plate first
  const visiblePhotos = matchedEditionMeta
    ? [
        ...basePhotos.filter((p) => p.src === matchedEditionMeta.image),
        ...basePhotos.filter((p) => p.src !== matchedEditionMeta.image),
      ]
    : basePhotos;

  const showPhotos =
    activeTab === 'all' ||
    activeTab === 'Exhibition Floor' ||
    activeTab === 'Conference' ||
    activeTab === 'Venue & Entrance';
  const showVideos = activeTab === 'all' || activeTab === 'videos';
  const showPress = activeTab === 'all' || activeTab === 'press';

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + MEDIA_ITEMS.length) % MEDIA_ITEMS.length);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % MEDIA_ITEMS.length);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  const tabs: { id: MediaTab; label: string }[] = [
    { id: 'all', label: 'All Media' },
    { id: 'Exhibition Floor', label: 'Exhibition Floor' },
    { id: 'Conference', label: 'IDMA Conference' },
    { id: 'Venue & Entrance', label: 'Venue & Entrance' },
    { id: 'videos', label: 'Videos' },
    { id: 'press', label: 'Press & Coverage' },
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <SEO
        title="Media, Past Events Gallery & Press Coverage | PHARMAC SOUTH"
        description="Explore verified conference photos, technology showcases, event videos, and print/TV PR coverage dossiers from past editions of Pharmac South."
        canonical="https://pharmacsouth.com/media"
      />

      {/* 1. PRESS ROOM HEADER */}
      <section className="bg-pharma-warm border-b border-slate-200 py-14 sm:py-18">
        <div className="editorial-container flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-left">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-kicker">Media &amp; Press Archive</span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-pharma-navy font-heading leading-[1.12]">
              Gallery, Broadcast Reach &amp; Press Dossiers
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Photographs from Chennai Trade Centre, IDMA (TNPKSB) seminars, video highlights, and
              audited print &amp; television coverage.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-left border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-300">
            <div>
              <p className="text-xl font-bold text-pharma-navy font-heading tabular-nums">
                ₹87,84,810
              </p>
              <p className="text-xs text-slate-500">2023 Print PR Value</p>
            </div>
            <div>
              <p className="text-xl font-bold text-pharma-navy font-heading tabular-nums">
                14 Channels
              </p>
              <p className="text-xs text-slate-500">2024 Live TV Coverage</p>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-container py-12 sm:py-14 space-y-14">
        {matchedEditionMeta && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-l-2 border-pharma-crimson bg-pharma-ice px-5 py-4 text-left">
            <div>
              <p className="text-xs font-semibold text-pharma-cobalt">Selected Edition</p>
              <p className="text-base font-bold text-pharma-navy font-heading">
                Pharmac South {matchedEditionMeta.year} &middot; {matchedEditionMeta.note} (
                {matchedEditionMeta.dates})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="h-9 px-4 border border-slate-300 rounded-sm bg-white hover:border-pharma-navy text-xs font-semibold text-pharma-navy transition-colors"
            >
              Show All Editions
            </button>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors ${
                activeTab === t.id
                  ? 'bg-pharma-navy text-white border-pharma-navy'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-pharma-navy'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 2. PHOTO GALLERY (Uniform 4:3 Grid) */}
        {showPhotos && (
          <div className="space-y-6 text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading">
              Exhibition &amp; Conference Photos ({visiblePhotos.length})
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {visiblePhotos.map((item) => {
                const idx = MEDIA_ITEMS.findIndex((m) => m.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group text-left flex flex-col space-y-2.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 rounded-sm">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-semibold text-pharma-cobalt block">
                        {item.category}
                      </span>
                      <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. VIDEOS */}
        {showVideos && (
          <div className="space-y-6 text-left pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="editorial-kicker">Video Highlights</span>
                <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading mt-1">
                  Official Event Videos
                </h2>
              </div>
              <a
                href={EVENT_DETAILS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-pharma-cobalt hover:text-pharma-navy inline-flex items-center gap-1 transition-colors"
              >
                <span>Orbit Exhibitions YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MEDIA_VIDEOS.map((vid) => (
                <a
                  key={vid.id}
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col space-y-3"
                >
                  <div className="relative aspect-video bg-pharma-deep rounded-sm overflow-hidden">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-pharma-deep/25 flex items-center justify-center">
                      <span className="px-3.5 py-2 bg-white text-pharma-navy rounded-sm text-xs font-semibold inline-flex items-center gap-2 shadow-sm">
                        <Play className="w-3.5 h-3.5 text-pharma-crimson fill-current" />
                        <span>Watch on YouTube</span>
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-pharma-navy font-heading">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{vid.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* 4. PRESS & MEDIA COVERAGE */}
        {showPress && (
          <div className="space-y-10 text-left pt-2">
            <div className="border-b border-slate-200 pb-4 space-y-1">
              <span className="editorial-kicker">Audited Press Coverage</span>
              <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading">
                Print, Digital &amp; Television Dossiers (2023 – 2025)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                { year: '2025', data: MEDIA_COVERAGE_DATA[2025] },
                { year: '2024', data: MEDIA_COVERAGE_DATA[2024] },
                { year: '2023', data: MEDIA_COVERAGE_DATA[2023] },
              ].map((entry) => (
                <div
                  key={entry.year}
                  className="border border-slate-200 rounded-sm p-6 flex flex-col justify-between space-y-5 bg-white"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                      <span className="text-lg font-bold text-pharma-navy font-heading">
                        {entry.year} Edition
                      </span>
                      {'prValue' in entry.data && entry.data.prValue ? (
                        <span className="text-xs font-semibold text-pharma-crimson tabular-nums">
                          PR Value: {entry.data.prValue}
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-pharma-cobalt">
                          The Hindu &amp; PharmaBiz
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {entry.data.summary}
                    </p>

                    {'highlights' in entry.data && entry.data.highlights && (
                      <ul className="pt-1 space-y-1.5 text-xs text-slate-700">
                        {entry.data.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-pharma-cobalt shrink-0 mt-1.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <a
                    href={entry.data.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 border border-slate-300 hover:border-pharma-navy hover:bg-pharma-navy hover:text-white text-pharma-navy text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View {entry.year} Coverage PDF</span>
                  </a>
                </div>
              ))}
            </div>

            {/* 2024 Audited Print Table & TV Channels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 border border-slate-200 rounded-sm bg-white overflow-hidden">
                <div className="px-5 py-3.5 bg-pharma-ice border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-pharma-navy font-heading">
                    2024 Print Publication Coverage
                  </h3>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    1,112 sq. cm
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold">Publication</th>
                        <th className="py-2.5 px-4 font-semibold">Date</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Space (sq.cm)</th>
                        <th className="py-2.5 px-4 font-semibold text-right">PR Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {MEDIA_COVERAGE_DATA[2024].printPublications.map((pub) => (
                        <tr key={pub.name} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-semibold text-pharma-navy">{pub.name}</td>
                          <td className="py-2.5 px-4 text-slate-500 tabular-nums">{pub.date}</td>
                          <td className="py-2.5 px-4 text-right tabular-nums">{pub.sqCm}</td>
                          <td className="py-2.5 px-4 font-semibold text-pharma-cobalt text-right tabular-nums">
                            {pub.prValue}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 bg-pharma-ice rounded-sm p-6 space-y-4">
                <h3 className="text-base font-bold text-pharma-navy font-heading">
                  14 Live Television News Channels (2024)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {MEDIA_COVERAGE_DATA[2024].tvChannels.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Lightbox */}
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
              <span className="text-xs font-medium text-amber-300">
                {MEDIA_ITEMS[lightboxIndex].category} &middot; {lightboxIndex + 1} /{' '}
                {MEDIA_ITEMS.length}
              </span>
              <p className="text-sm font-medium mt-0.5">{MEDIA_ITEMS[lightboxIndex].caption}</p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-white rounded-sm border border-white/20"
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
              className="max-w-full max-h-[78vh] object-contain"
            />
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-pharma-navy/90 hover:bg-pharma-crimson text-white flex items-center justify-center rounded-sm border border-white/25 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-pharma-navy/90 hover:bg-pharma-crimson text-white flex items-center justify-center rounded-sm border border-white/25 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaPage;
