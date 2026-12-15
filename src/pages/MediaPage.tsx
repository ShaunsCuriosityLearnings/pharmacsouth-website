import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FileText,
  Play,
  Plus,
  Minus,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import {
  MEDIA_ITEMS,
  MEDIA_VIDEOS,
  MEDIA_COVERAGE_DATA,
  PAST_EDITIONS,
  EVENT_DETAILS,
  MediaGalleryItem,
} from '../data/pharmacData';

const EDITIONS_DESC = [...PAST_EDITIONS].reverse();

const EDITION_GALLERIES: Record<string, Omit<MediaGalleryItem, 'edition'>[]> = {
  '2025': [
    { id: 'ed25-1', src: '/assets/images/editions/2025/01.jpg', caption: 'Brand Impact Awards ceremony on stage at Pharmac South 2025', category: 'Conference' },
    { id: 'ed25-2', src: '/assets/images/editions/2025/02.jpg', caption: 'Ceremonial lamp lighting inaugurating the 10th Edition in Chennai', category: 'Conference' },
    { id: 'ed25-3', src: '/assets/images/editions/2025/03.jpg', caption: 'Trade visitors and exhibitors across the Pharmac South 2025 floor', category: 'Exhibition Floor' },
    { id: 'ed25-4', src: '/assets/images/editions/2025/04.jpg', caption: 'B2B technical discussions and live equipment walkthroughs at stalls', category: 'Exhibition Floor' },
    { id: 'ed25-5', src: '/assets/images/editions/2025/05.jpg', caption: 'Keynote address at the 10th Edition Pharmac South 2025 Conference', category: 'Conference' },
    { id: 'ed25-6', src: '/assets/images/editions/2025/06.jpg', caption: 'Pharmaceutical processing machinery showcase on the exhibition floor', category: 'Exhibition Floor' },
    { id: 'ed25-7', src: '/assets/images/editions/2025/07.jpg', caption: 'Dignitaries and industry leaders at the 2025 inaugural session', category: 'Conference' },
    { id: 'ed25-8', src: '/assets/images/editions/2025/08.jpg', caption: 'Stage felicitation and memento presentation at Pharmac South 2025', category: 'Conference' },
    { id: 'ed25-9', src: '/assets/images/editions/2025/09.jpg', caption: 'Formulation and product demonstrations with trade buyers', category: 'Exhibition Floor' },
  ],
  '2024': [
    { id: 'ed24-1', src: '/assets/images/editions/2024/01.jpg', caption: 'Inaugural dais at the 9th Edition Pharmac South 2024', category: 'Conference' },
    { id: 'ed24-2', src: '/assets/images/editions/2024/02.jpg', caption: 'Focused B2B buyer-seller meeting inside an exhibition booth', category: 'Exhibition Floor' },
    { id: 'ed24-3', src: '/assets/images/editions/2024/03.jpg', caption: 'Busy exhibition stalls and commercial discussions at Chennai Trade Centre', category: 'Exhibition Floor' },
    { id: 'ed24-4', src: '/assets/images/editions/2024/04.jpg', caption: 'Packed conference auditorium during IDMA (TNPKSB) technical sessions', category: 'Conference' },
    { id: 'ed24-5', src: '/assets/images/editions/2024/05.jpg', caption: 'Stage felicitation and industry awards at Pharmac South 2024', category: 'Conference' },
    { id: 'ed24-6', src: '/assets/images/editions/2024/06.jpg', caption: 'Official inauguration ceremony with chief guests and organizers', category: 'Conference' },
    { id: 'ed24-7', src: '/assets/images/editions/2024/07.jpg', caption: 'Analytical instruments and laboratory equipment exhibitor booth', category: 'Exhibition Floor' },
    { id: 'ed24-8', src: '/assets/images/editions/2024/08.jpg', caption: 'Exhibitor recognition and certificate presentation on the floor', category: 'Exhibition Floor' },
    { id: 'ed24-9', src: '/assets/images/editions/2024/09.jpg', caption: 'Technical conference presentation for pharma delegates', category: 'Conference' },
  ],
  '2023': [
    { id: 'ed23-1', src: '/assets/images/editions/2023/01.jpg', caption: 'Exhibition booth and B2B buyer interactions at Pharmac South 2023', category: 'Exhibition Floor' },
    { id: 'ed23-2', src: '/assets/images/editions/2023/02.jpg', caption: 'Senior pharma delegates and industry leaders in the conference hall', category: 'Conference' },
    { id: 'ed23-3', src: '/assets/images/editions/2023/03.jpg', caption: 'High visitor footfall across the main exhibition aisle in 2023', category: 'Exhibition Floor' },
    { id: 'ed23-4', src: '/assets/images/editions/2023/04.jpg', caption: 'Stage memento and award presentation at the 8th Edition', category: 'Conference' },
    { id: 'ed23-5', src: '/assets/images/editions/2023/05.jpg', caption: 'Wide view of exhibition booths and visitor engagement', category: 'Exhibition Floor' },
    { id: 'ed23-6', src: '/assets/images/editions/2023/06.jpg', caption: 'IDMA (TNPKSB) & Orbit Exhibitions leadership dais at Pharmac South 2023', category: 'Conference' },
    { id: 'ed23-7', src: '/assets/images/editions/2023/07.jpg', caption: 'Chennai Trade Centre entrance welcoming Pharmac South 2023 visitors', category: 'Venue & Entrance' },
    { id: 'ed23-8', src: '/assets/images/editions/2023/08.jpg', caption: 'Keynote address during the 8th Edition inaugural conference', category: 'Conference' },
    { id: 'ed23-9', src: '/assets/images/editions/2023/09.jpg', caption: 'Felicitation of distinguished speakers and partners on stage', category: 'Conference' },
  ],
  '2022': [
    { id: 'ed22-1', src: '/assets/images/editions/2022/01.jpg', caption: 'Inaugural leadership lineup on stage at Pharmac South 2022', category: 'Conference' },
    { id: 'ed22-2', src: '/assets/images/editions/2022/02.jpg', caption: 'Valedictory function and award presentation at the 7th Edition', category: 'Conference' },
    { id: 'ed22-3', src: '/assets/images/editions/2022/03.jpg', caption: 'Pharmac Awards and Networking Evening recognition ceremony', category: 'Conference' },
    { id: 'ed22-4', src: '/assets/images/editions/2022/04.jpg', caption: 'Pharmaceutical processing machinery booth and exhibitor team', category: 'Exhibition Floor' },
    { id: 'ed22-5', src: '/assets/images/editions/2022/05.jpg', caption: 'Busy exhibition aisle with B2B discussions between stalls', category: 'Exhibition Floor' },
    { id: 'ed22-6', src: '/assets/images/editions/2022/06.jpg', caption: 'Conference panel and keynote session at Chennai Trade Centre', category: 'Conference' },
    { id: 'ed22-7', src: '/assets/images/editions/2022/07.jpg', caption: 'Ceremonial lamp lighting opening Pharmac South 2022', category: 'Conference' },
    { id: 'ed22-8', src: '/assets/images/editions/2022/08.jpg', caption: 'Nutraceutical and formulation exhibitor booth with visitors', category: 'Exhibition Floor' },
    { id: 'ed22-9', src: '/assets/images/editions/2022/09.jpg', caption: 'Trade visitors reviewing product catalogs and technical specs', category: 'Exhibition Floor' },
  ],
};

function getAllEditionPhotos(
  year: string,
  coverImage: string,
  editionIdx: number
): MediaGalleryItem[] {
  if (EDITION_GALLERIES[year]) {
    const featured = EDITION_GALLERIES[year].map((item) => ({ ...item, edition: year }));
    const extras: MediaGalleryItem[] = Array.from({ length: 21 }, (_, i) => {
      const num = String(i + 10).padStart(2, '0');
      return {
        id: `ed${year}-${num}`,
        src: `/assets/images/editions/${year}/${num}.jpg`,
        caption: `Pharmac South ${year} — Exhibition Floor, Stalls & Conference Highlights`,
        category: i % 2 === 0 ? 'Exhibition Floor' : 'Conference',
        edition: year,
      };
    });
    return [...featured, ...extras];
  }
  const coverMatch = MEDIA_ITEMS.find((m) => m.src === coverImage);
  const pool = MEDIA_ITEMS.filter((m) => m.src !== coverImage);
  const offset = (editionIdx * 3) % Math.max(pool.length, 1);
  const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
  return coverMatch ? [coverMatch, ...rotated] : rotated;
}

const EDITION_NOTES: Record<string, [string, string]> = {
  '2026': [
    'The 11th edition convened formulation leaders, cleanroom engineers, and machinery OEMs across Hall 3 at Chennai Trade Centre.',
    'Live equipment demonstrations, Revised Schedule M workshops, and high-intent B2B sourcing anchored the two-day showcase.',
  ],
  '2025': [
    'Marking a decade of Pharmac South, the 10th Anniversary edition brought together contract manufacturers, API suppliers, and analytical labs.',
    'Delegates from Tamil Nadu, Telangana, Karnataka, Andhra Pradesh, and Kerala participated in focused buyer-seller meetings.',
  ],
  '2024': [
    'Featuring 147 exhibitors across Chennai Trade Centre, the 9th edition spotlighted WHO-GMP plant upgrades and sterile manufacturing.',
    'Technical seminars addressed cleanroom HVAC validation, water systems, and nutraceutical scale-up.',
  ],
};

function getEditionCopy(year: string, note: string, dates: string): [string, string] {
  if (EDITION_NOTES[year]) return EDITION_NOTES[year];
  return [
    `Held on ${dates} at Chennai Trade Centre, ${note} united pharmaceutical machinery OEMs, cleanroom specialists, and formulation partners.`,
    'Exhibitors showcased processing lines, QA/QC instrumentation, and turnkey packaging systems to Southern India’s B2B pharma buyers.',
  ];
}

const PhotoTile: React.FC<{
  item: MediaGalleryItem;
  className?: string;
  onOpen: (item: MediaGalleryItem) => void;
}> = ({ item, className = '', onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(item)}
    aria-label={item.caption}
    className={`group relative overflow-hidden rounded-xl bg-slate-100 block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pharma-cobalt ${className}`}
  >
    <img
      src={item.src}
      alt={item.caption}
      loading="lazy"
      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
    />
    <div
      className="absolute inset-0 bg-gradient-to-t from-pharma-deep/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 text-left"
      aria-hidden="true"
    >
      <span className="text-[11px] font-medium text-white line-clamp-2 leading-snug">
        {item.caption}
      </span>
    </div>
  </button>
);

const AsymmetricEditionGrid: React.FC<{
  photos: MediaGalleryItem[];
  variant: number;
  onOpen: (item: MediaGalleryItem) => void;
}> = ({ photos, variant, onOpen }) => {
  const p = (i: number) => photos[i % photos.length];

  if (variant % 3 === 0) {
    // Variant A: Reference-matched asymmetric 9-plate editorial spread
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="col-span-2 lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-[285px]">
            <PhotoTile item={p(0)} onOpen={onOpen} />
          </div>

          <div className="col-span-2 lg:col-span-4 grid grid-cols-2 gap-3 lg:h-[285px]">
            <div className="aspect-square lg:aspect-auto lg:h-[124px]">
              <PhotoTile item={p(1)} onOpen={onOpen} />
            </div>
            <div className="aspect-square lg:aspect-auto lg:h-[124px]">
              <PhotoTile item={p(2)} onOpen={onOpen} />
            </div>
            <div className="col-span-2 aspect-[16/9] lg:aspect-auto lg:h-[149px]">
              <PhotoTile item={p(3)} onOpen={onOpen} />
            </div>
          </div>

          <div className="col-span-2 lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-[285px]">
            <PhotoTile item={p(4)} onOpen={onOpen} />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="col-span-2 lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-[270px]">
            <PhotoTile item={p(5)} onOpen={onOpen} />
          </div>

          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 gap-3 lg:h-[270px]">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[106px]">
              <PhotoTile item={p(6)} onOpen={onOpen} />
            </div>
            <div className="aspect-[4/5] lg:aspect-auto lg:h-[152px]">
              <PhotoTile item={p(7)} onOpen={onOpen} />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-4 grid grid-cols-2 gap-3 lg:h-[270px]">
            <div className="col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[150px]">
              <PhotoTile item={p(8)} onOpen={onOpen} />
            </div>
            <div className="aspect-square lg:aspect-auto lg:h-[108px]">
              <PhotoTile item={p(0)} onOpen={onOpen} />
            </div>
            <div className="aspect-square lg:aspect-auto lg:h-[108px]">
              <PhotoTile item={p(2)} onOpen={onOpen} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant % 3 === 1) {
    // Variant B: Tall left anchor + 2x2 grid + wide panoramic footer
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="col-span-2 lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-[340px]">
            <PhotoTile item={p(0)} onOpen={onOpen} />
          </div>
          <div className="col-span-2 lg:col-span-7 grid grid-cols-2 gap-3 lg:h-[340px]">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[164px]">
              <PhotoTile item={p(1)} onOpen={onOpen} />
            </div>
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[164px]">
              <PhotoTile item={p(2)} onOpen={onOpen} />
            </div>
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[164px]">
              <PhotoTile item={p(3)} onOpen={onOpen} />
            </div>
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[164px]">
              <PhotoTile item={p(4)} onOpen={onOpen} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="col-span-2 lg:col-span-8 aspect-[16/9] lg:aspect-auto lg:h-[190px]">
            <PhotoTile item={p(5)} onOpen={onOpen} />
          </div>
          <div className="col-span-2 lg:col-span-4 aspect-[16/9] lg:aspect-auto lg:h-[190px]">
            <PhotoTile item={p(6)} onOpen={onOpen} />
          </div>
        </div>
      </div>
    );
  }

  // Variant C: Wide lead + 2-up right, followed by 3-up balanced strip
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="col-span-2 lg:col-span-8 aspect-[16/10] lg:aspect-auto lg:h-[285px]">
          <PhotoTile item={p(0)} onOpen={onOpen} />
        </div>
        <div className="col-span-2 lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 lg:h-[285px]">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-[136px]">
            <PhotoTile item={p(1)} onOpen={onOpen} />
          </div>
          <div className="aspect-[4/3] lg:aspect-auto lg:h-[136px]">
            <PhotoTile item={p(2)} onOpen={onOpen} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="col-span-1 lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-[215px]">
          <PhotoTile item={p(3)} onOpen={onOpen} />
        </div>
        <div className="col-span-1 lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-[215px]">
          <PhotoTile item={p(4)} onOpen={onOpen} />
        </div>
        <div className="col-span-2 lg:col-span-4 aspect-[16/9] lg:aspect-auto lg:h-[215px]">
          <PhotoTile item={p(5)} onOpen={onOpen} />
        </div>
      </div>
    </div>
  );
};

const MediaPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const editionFilter = searchParams.get('edition');
  const [openYear, setOpenYear] = useState<string | null>(() => editionFilter || '2026');
  const [editionPages, setEditionPages] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{
    items: MediaGalleryItem[];
    index: number;
  } | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (editionFilter) {
      setOpenYear(editionFilter);
    }
  }, [editionFilter]);

  const matchedEditionMeta = editionFilter
    ? PAST_EDITIONS.find((ed) => ed.year === editionFilter)
    : undefined;

  const openEditionLightbox = (editionPhotos: MediaGalleryItem[], clickedItem: MediaGalleryItem) => {
    const idx = editionPhotos.findIndex((p) => p.id === clickedItem.id);
    setLightboxState({
      items: editionPhotos,
      index: idx >= 0 ? idx : 0,
    });
  };

  const handlePrevLightbox = () => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
  };

  const handleNextLightbox = () => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index + 1) % prev.items.length,
      };
    });
  };

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxState(null);
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState]);

  const stepEditionPage = (year: string, dir: 'prev' | 'next', totalPhotos: number, perPage: number) => {
    const totalPages = Math.max(1, Math.ceil(totalPhotos / perPage));
    setEditionPages((prev) => {
      const current = prev[year] || 0;
      const next =
        dir === 'next' ? (current + 1) % totalPages : (current - 1 + totalPages) % totalPages;
      return { ...prev, [year]: next };
    });
  };

  const getSliceForPage = (
    allPhotos: MediaGalleryItem[],
    page: number,
    perPage: number
  ): MediaGalleryItem[] => {
    if (allPhotos.length <= perPage) return allPhotos;
    const start = (page * perPage) % allPhotos.length;
    const result: MediaGalleryItem[] = [];
    for (let i = 0; i < perPage; i++) {
      result.push(allPhotos[(start + i) % allPhotos.length]);
    }
    return result;
  };

  const formatTwoDigit = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="bg-white text-slate-900 min-h-screen overflow-x-clip">
      <SEO
        title="Media, Past Events Gallery & Press Coverage | PHARMAC SOUTH"
        description="Explore verified conference photos, technology showcases, event videos, and print/TV PR coverage dossiers from past editions of Pharmac South."
        canonical="https://pharmacsouth.com/media"
      />

      {/* 1. CLEAN EDITORIAL HEADER (Teal Secondary Band) */}
      <section className="bg-pharma-teal text-white border-b border-pharma-teal-dark py-10 sm:py-14">
        <div className="w-full max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-10 text-left">
          <div className="max-w-3xl space-y-2.5">
            <span className="editorial-kicker-light">Media &amp; Press Archive</span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white font-heading leading-[1.12]">
              Gallery, Broadcast Reach &amp; Press Dossiers
            </h1>
            <p className="text-sm sm:text-base text-teal-50/95 leading-relaxed">
              Photographs from Chennai Trade Centre, IDMA (TNPKSB) seminars, video highlights, and
              audited print &amp; television coverage.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-10">
        {matchedEditionMeta && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-l-2 border-pharma-crimson bg-pharma-ice px-5 py-3.5 text-left">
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
              Clear Filter
            </button>
          </div>
        )}

        {/* 2. YEAR-BY-YEAR EDITORIAL GALLERY ACCORDION (2026 -> 2014) */}
        <div className="space-y-5 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="editorial-kicker">Edition Archives</span>
              <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading mt-1">
                Pharmac South Through the Years (2026 &ndash; 2014)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">Select an edition year to view its gallery</p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {EDITIONS_DESC.map((ed, idx) => {
              const isOpen = openYear === ed.year;
              const editionTitle = ed.note.split('•')[0].trim();
              const allEditionPhotos = getAllEditionPhotos(ed.year, ed.image, idx);
              const perPage = idx % 3 === 0 ? 9 : idx % 3 === 1 ? 7 : 6;
              const currentPage = editionPages[ed.year] || 0;
              const visiblePhotos = getSliceForPage(allEditionPhotos, currentPage, perPage);
              const startPhotoIndex = (currentPage * perPage) % allEditionPhotos.length;
              const [copy1, copy2] = getEditionCopy(ed.year, editionTitle, ed.dates);

              return (
                <div key={ed.year}>
                  <button
                    type="button"
                    onClick={() => setOpenYear(isOpen ? null : ed.year)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group transition-colors"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`text-2xl sm:text-3xl font-bold font-heading tabular-nums transition-colors ${isOpen
                            ? 'text-pharma-navy'
                            : 'text-slate-700 group-hover:text-pharma-navy'
                          }`}
                      >
                        {ed.year}
                      </span>
                      <span className="text-xs sm:text-sm text-slate-600 truncate">
                        {editionTitle} &middot; {ed.dates}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${isOpen
                          ? 'border-pharma-navy bg-pharma-navy text-white'
                          : 'border-slate-300 text-slate-600 group-hover:border-pharma-navy group-hover:text-pharma-navy'
                        }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-8 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                      {/* Left Restrained Editorial Column (3 cols = 25% on desktop) */}
                      <div className="lg:col-span-3 flex flex-col justify-between gap-6 py-1 text-left">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-slate-600 tracking-wide">
                            {ed.dates} &middot; Chennai Trade Centre
                          </p>
                          <h3 className="text-3xl sm:text-[2.5rem] font-bold text-pharma-navy font-heading leading-[1.05] tabular-nums">
                            {ed.year}
                          </h3>
                          <p className="text-xl sm:text-2xl font-normal text-slate-600 font-heading leading-tight">
                            {editionTitle}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                            <p>{copy1}</p>
                            <p>{copy2}</p>
                          </div>

                          {/* Subtle Edition Image Navigation & Counter */}
                          <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200/80">
                            <span
                              className="text-xs font-medium text-slate-600 tabular-nums tracking-wide"
                              aria-live="polite"
                            >
                              {formatTwoDigit(startPhotoIndex + 1)} /{' '}
                              {formatTwoDigit(allEditionPhotos.length)}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  stepEditionPage(ed.year, 'prev', allEditionPhotos.length, perPage)
                                }
                                aria-label={`Previous ${ed.year} photos`}
                                className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-pharma-navy text-pharma-navy flex items-center justify-center transition-colors"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  stepEditionPage(ed.year, 'next', allEditionPhotos.length, perPage)
                                }
                                aria-label={`Next ${ed.year} photos`}
                                className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-pharma-navy text-pharma-navy flex items-center justify-center transition-colors"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Substantial Asymmetric Gallery (9 cols = 75% on desktop, swipeable on mobile) */}
                      <div
                        className="lg:col-span-9 touch-pan-y"
                        onTouchStart={(e) => {
                          touchStartX.current = e.touches[0].clientX;
                        }}
                        onTouchEnd={(e) => {
                          if (touchStartX.current === null) return;
                          const deltaX = e.changedTouches[0].clientX - touchStartX.current;
                          touchStartX.current = null;
                          if (Math.abs(deltaX) > 45) {
                            stepEditionPage(
                              ed.year,
                              deltaX < 0 ? 'next' : 'prev',
                              allEditionPhotos.length,
                              perPage
                            );
                          }
                        }}
                      >
                        <AsymmetricEditionGrid
                          photos={visiblePhotos}
                          variant={idx}
                          onOpen={(clicked) => openEditionLightbox(allEditionPhotos, clicked)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. VIDEOS */}
        <div className="space-y-5 text-left pt-2">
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

          <div className="mobile-scroll-row-md md:grid-cols-3 md:gap-6">
            {MEDIA_VIDEOS.map((vid) => (
              <a
                key={vid.id}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-[80vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-start flex flex-col space-y-3"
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

        {/* 4. PRESS & MEDIA COVERAGE */}
        <div className="space-y-8 text-left pt-2">
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <span className="editorial-kicker">Audited Press Coverage</span>
            <h2 className="text-xl sm:text-2xl font-bold text-pharma-navy font-heading">
              Print, Digital &amp; Television Dossiers (2023 – 2025)
            </h2>
          </div>

          <div className="mobile-scroll-row-md md:grid-cols-3 md:gap-6 lg:gap-8">
            {[
              { year: '2025', data: MEDIA_COVERAGE_DATA[2025] },
              { year: '2024', data: MEDIA_COVERAGE_DATA[2024] },
              { year: '2023', data: MEDIA_COVERAGE_DATA[2023] },
            ].map((entry) => (
              <div
                key={entry.year}
                className="w-[84vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start border border-slate-200 rounded-sm p-5 sm:p-6 flex flex-col justify-between space-y-5 bg-white"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                    <span className="text-lg font-bold text-pharma-navy font-heading">
                      {entry.year} Edition
                    </span>
                    {entry.year === '2025' && (
                      <span className="text-xs font-semibold text-pharma-teal">
                        The Hindu &amp; PharmaBiz
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {entry.data.summary}
                  </p>

                  {'highlights' in entry.data &&
                    Array.isArray(entry.data.highlights) && (
                      <ul className="pt-1 space-y-1.5 text-xs text-slate-700">
                        {entry.data.highlights.map((hl: string) => (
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

          {/* 2024 TV Channels (Authentic Channel Logos Pending Verified Broadcaster Assets) */}
          <div className="bg-pharma-ice rounded-sm p-6 space-y-3 border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-pharma-teal block">
                  Television Broadcast Coverage
                </span>
                <h3 className="text-base sm:text-lg font-bold text-pharma-navy font-heading">
                  14 Live Television News Channels (2024)
                </h3>
              </div>
              <span className="text-xs text-slate-600">
                Channel logos will be added once verified broadcaster assets are available
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
              {MEDIA_COVERAGE_DATA[2024].tvChannels.join(' · ')}
            </p>
          </div>

          {/* PharmaBiz Coverage Links (Pending Verified Source URLs) */}
          <div className="bg-pharma-teal-mist rounded-sm p-6 border border-pharma-teal-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-pharma-teal block">
                Trade Media Partner &middot; Chronicle PharmaBiz
              </span>
              <h3 className="text-base font-bold text-pharma-navy font-heading">
                PharmaBiz Editorial Coverage Archive
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                Direct PharmaBiz article links (courtesy of Vilas Sir) will be published here
                once verified source URLs are provided.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-pharma-teal-border text-xs font-semibold text-pharma-teal shrink-0 self-start sm:self-center">
              Links Pending
            </span>
          </div>
        </div>
      </section>

      {/* Edition-Scoped Lightbox */}
      {lightboxState && lightboxState.items[lightboxState.index] && (
        <div
          className="fixed inset-0 z-[110] bg-pharma-deep/95 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white pb-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-medium text-amber-300 tabular-nums">
                {lightboxState.items[lightboxState.index].category} &middot;{' '}
                {formatTwoDigit(lightboxState.index + 1)} /{' '}
                {formatTwoDigit(lightboxState.items.length)}
              </span>
              <p className="text-sm font-medium mt-0.5">
                {lightboxState.items[lightboxState.index].caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxState(null)}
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
              src={lightboxState.items[lightboxState.index].src}
              alt={lightboxState.items[lightboxState.index].caption}
              className="max-w-full max-h-[78vh] object-contain"
            />
            <button
              type="button"
              onClick={handlePrevLightbox}
              className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-pharma-navy/90 hover:bg-pharma-crimson text-white flex items-center justify-center rounded-sm border border-white/25 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextLightbox}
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
