import React from 'react';
import { FileText, Download, Newspaper } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { EVENT_DETAILS, MEDIA_COVERAGE_DATA } from '../data/pharmacData';

const MediaCoveragePage: React.FC = () => {
  const documents = [
    {
      title: 'PHARMAC SOUTH 2027 Official Brochure',
      description: 'Event overview, exhibitor profile sectors, stall tariff, and sponsorship tiers.',
      href: EVENT_DETAILS.pdfs.brochure,
      tag: '2027 Prospectus',
    },
    {
      title: 'Post-Show Report 2026',
      description: 'Edition summary, exhibitor participation highlights, and conference takeaways.',
      href: EVENT_DETAILS.pdfs.postShowReport2026,
      tag: 'Post-Show Report',
    },
    {
      title: 'Media Coverage Dossier 2024',
      description: 'Compiled print and trade journal coverage across regional pharma press.',
      href: EVENT_DETAILS.pdfs.mediaCoverage2024,
      tag: 'Press Archive',
    },
    {
      title: 'Media Coverage Dossier 2023',
      description: 'Trade publication highlights from the 2023 edition.',
      href: EVENT_DETAILS.pdfs.mediaCoverage2023,
      tag: 'Press Archive',
    },
    {
      title: 'The Hindu Print Feature (2025)',
      description: 'Full-page newspaper feature published in The Hindu.',
      href: EVENT_DETAILS.pdfs.hinduAd2025,
      tag: 'Print Feature',
    },
  ];

  const magazineCovers = [
    {
      src: '/assets/images/medium-covers-430-x-600-px-11.png',
      alt: 'Trade publication cover feature 1',
    },
    {
      src: '/assets/images/medium-covers-430-x-600-px-12.png',
      alt: 'Trade publication cover feature 2',
    },
    {
      src: '/assets/images/medium-covers-430-x-600-px-13.png',
      alt: 'Trade publication cover feature 3',
    },
  ];

  return (
    <>
      <SEO
        title="Media Coverage & Downloads | PHARMAC SOUTH 2027"
        description="Download PHARMAC SOUTH brochures, 2026 post-show report, media coverage dossiers, and view trade press mentions."
        canonical="https://pharmacsouth.com/media-coverage"
      />

      <section className="bg-pharma-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Press &amp; Official Publications
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Media Coverage &amp; Downloads</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Official brochures, post-show reports, and pharmaceutical trade publication archives.
          </p>
        </div>
      </section>

      {/* Official PDF Downloads */}
      <section className="bg-white section-pad border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-bold text-pharma-navy">Official PDF Documents</h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any document below to view or download directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-slate-200 hover:border-pharma-teal rounded-md p-6 flex flex-col justify-between space-y-4 transition-colors bg-white"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-pharma-teal">
                      {doc.tag}
                    </span>
                    <FileText className="w-5 h-5 text-slate-400 group-hover:text-pharma-teal transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-pharma-navy group-hover:text-pharma-teal transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma-navy pt-2 border-t border-slate-100">
                  <Download className="w-3.5 h-3.5" />
                  Open PDF Document
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Press Mentions & Print Covers */}
      <section className="bg-pharma-ice section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-2">
                Trade Press
              </p>
              <h2 className="text-2xl font-bold text-pharma-navy">
                Recognized Across Pharma &amp; Business Publications
              </h2>
            </div>

            <div className="space-y-4">
              {([2025, 2024, 2023] as const).map((yr) => {
                const entry = MEDIA_COVERAGE_DATA[yr];
                return (
                  <div
                    key={yr}
                    className="bg-white border border-slate-200 rounded-md p-5 flex items-start gap-3"
                  >
                    <Newspaper className="w-5 h-5 text-pharma-teal shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-bold text-pharma-navy">{yr} Edition Press</p>
                        {'prValue' in entry && entry.prValue && (
                          <span className="text-xs font-semibold text-pharma-teal">
                            PR Value: {entry.prValue}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{entry.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-pharma-teal mb-4">
              Featured Publication Covers
            </p>
            <div className="grid grid-cols-3 gap-4">
              {magazineCovers.map((cover) => (
                <div
                  key={cover.src}
                  className="bg-white border border-slate-200 rounded-md overflow-hidden"
                >
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MediaCoveragePage;
