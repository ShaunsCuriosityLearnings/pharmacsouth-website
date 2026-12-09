import React from 'react';
import { Link } from 'react-router-dom';
import { PAST_EDITIONS } from '../../data/pharmacData';

const EDITIONS_LATEST_FIRST = [...PAST_EDITIONS].reverse();

export const TrackRecordAlbums: React.FC = () => {
  return (
    <section
      aria-labelledby="track-record-heading"
      className="section-pad bg-white text-slate-900 border-b border-slate-200 overflow-hidden"
    >
      <div className="px-4 sm:px-6 lg:px-10">
        <div className="w-full space-y-8">
          <div className="space-y-1.5 max-w-xl text-left">
            <span className="editorial-kicker">Track Record (2026 &ndash; 2014)</span>
            <h2
              id="track-record-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              Pharmac South Throughout the Years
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
                      className="group relative shrink-0 w-[235px] sm:w-[265px] lg:w-[290px] h-[380px] sm:h-[430px] lg:h-[470px] overflow-hidden bg-pharma-deep"
                    >
                      <img
                        src={ed.image}
                        alt={`Pharmac South ${ed.year} edition`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                        aria-hidden="true"
                      />

                      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 pt-12 text-center space-y-1">
                        <span className="text-lg sm:text-xl font-semibold text-white font-heading leading-tight block tabular-nums">
                          {ed.year} &middot; {ed.note.split('•')[0].trim()}
                        </span>
                        <p className="text-xs italic text-white/85 truncate">{ed.dates}</p>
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
