import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';

interface GalleryItem {
  src: string;
  category: 'Exhibition Floor' | 'Conference' | 'Venue & Entrance';
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/assets/images/1-1.webp',
    category: 'Venue & Entrance',
    caption: 'Main exhibition arch welcoming trade visitors at Chennai Trade Centre',
  },
  {
    src: '/assets/images/2-1.webp',
    category: 'Venue & Entrance',
    caption: 'Hall 3 registration concourse with Orbit Exhibitions and IDMA TNPKSB branding',
  },
  {
    src: '/assets/images/5-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp',
    category: 'Conference',
    caption: 'Inaugural lamp lighting and dignitaries at IDMA TNPKSB technical seminar',
  },
  {
    src: '/assets/images/6-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp',
    category: 'Conference',
    caption: 'Keynote session at the Conference of Knowledge & Innovation',
  },
  {
    src: '/assets/images/7-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp',
    category: 'Conference',
    caption: 'Industry delegates and QA leaders attending regulatory workshops',
  },
  {
    src: '/assets/images/9-rosdt6bdhlruczy8b6huzipzshj5eb18f2snv0rrd4.webp',
    category: 'Exhibition Floor',
    caption: 'Live machinery demonstrations and technical B2B buyer consultations',
  },
  {
    src: '/assets/images/3-1.webp',
    category: 'Exhibition Floor',
    caption: 'Pharmaceutical processing equipment and cleanroom pavilions',
  },
  {
    src: '/assets/images/4-1.webp',
    category: 'Exhibition Floor',
    caption: 'Packaging automation and analytical instrumentation booths',
  },
  {
    src: '/assets/images/5-1.webp',
    category: 'Exhibition Floor',
    caption: 'Networking aisles connecting formulation buyers and OEM suppliers',
  },
  {
    src: '/assets/images/6-1.webp',
    category: 'Exhibition Floor',
    caption: 'Contract manufacturing and excipient partner stalls',
  },
  {
    src: '/assets/images/7-1.webp',
    category: 'Exhibition Floor',
    caption: 'Trade visitor rush across Hall 3 aisles',
  },
  {
    src: '/assets/images/8-1.webp',
    category: 'Exhibition Floor',
    caption: 'Exhibitor demonstrations for Southern pharma plant engineers',
  },
  {
    src: '/assets/images/9-1.webp',
    category: 'Exhibition Floor',
    caption: 'Evening B2B wrap-up and industry networking',
  },
];

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');

  const categories: ('All' | GalleryItem['category'])[] = [
    'All',
    'Exhibition Floor',
    'Conference',
    'Venue & Entrance',
  ];

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <>
      <SEO
        title="Event Gallery | PHARMAC SOUTH"
        description="Authentic photographs from PHARMAC SOUTH exhibition floors, IDMA TNPKSB conferences, and Chennai Trade Centre venues."
        canonical="https://pharmacsouth.com/gallery"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Visual Archive
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Event Gallery</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Moments from the PHARMAC SOUTH exhibition floor and IDMA TNPKSB technical conferences.
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                  filter === cat
                    ? 'bg-pharma-navy text-white'
                    : 'bg-pharma-ice text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <figure
                key={item.src}
                className="border border-slate-200 rounded-md overflow-hidden bg-white"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
                <figcaption className="p-4 space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-pharma-teal">
                    {item.category}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default GalleryPage;
