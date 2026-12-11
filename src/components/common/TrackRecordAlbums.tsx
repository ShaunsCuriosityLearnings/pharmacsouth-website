import React from 'react';
import { Link } from 'react-router-dom';
import { PAST_EDITIONS } from '../../data/pharmacData';

const EDITIONS_LATEST_FIRST = [...PAST_EDITIONS].reverse();

interface TrackRecordAlbumsProps {
  bgClassName?: string;
  kicker?: string;
  title?: string;
  compact?: boolean;
}

export const TrackRecordAlbums: React.FC<TrackRecordAlbumsProps> = ({
  bgClassName = 'bg-white',
  kicker = 'Track Record (2026 – 2014)',
  title = 'Pharmac South Throughout the Years',
  compact = false,
}) => {
  const heightClasses = compact
    ? 'h-[270px] sm:h-[300px] lg:h-[330px]'
    : 'h-[380px] sm:h-[430px] lg:h-[470px]';

  return (
    <section
      aria-labelledby="track-record-heading"
      className={`section-pad ${bgClassName} text-slate-900 border-b border-slate-200 overflow-hidden`}
    >
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="w-full space-y-6">
          <div className="space-y-1.5 max-w-xl text-left">
            <span className="editorial-kicker">{kicker}</span>
            <h2
              id="track-record-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              {title}
            </h2>
          </div>

          {/* Seamless Edge-to-Edge Revolving Portrait Strips (2026 -> 2014) */}
          <div className="marquee-row relative overflow-hidden">
            <div className="flex w-max gap-0 animate-marquee-track-record">
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex shrink-0 gap-0">
                  {EDITIONS_LATEST_FIRST.map((ed) => (
                    <Link
                      key={`${dupIdx}-${ed.year}`}
                      to={`/media?edition=${ed.year}`}
                      aria-label={`Open ${ed.year} edition gallery album`}
                      tabIndex={dupIdx === 1 ? -1 : undefined}
                      className={`group relative shrink-0 w-[235px] sm:w-[265px] lg:w-[290px] ${heightClasses} overflow-hidden bg-pharma-deep`}
                    >
                      <img
                        src={ed.image}
                        alt={`Pharmac South ${ed.year} edition`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#061224]/92 via-[#061224]/35 to-transparent"
                        aria-hidden="true"
                      />

                      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 pt-12 text-center space-y-1">
                        <span className="text-lg sm:text-xl font-semibold text-white font-heading leading-tight block tabular-nums">
                          {ed.year} &middot; {ed.note.split('•')[0].trim()}
                        </span>
                        <p className="text-xs sm:text-[13px] italic text-slate-200 truncate">{ed.dates}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
