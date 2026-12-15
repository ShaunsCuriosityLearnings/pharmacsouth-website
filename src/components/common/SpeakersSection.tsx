import React from 'react';
import { Mic2, Calendar, ArrowUpRight } from 'lucide-react';
import { EVENT_DETAILS } from '../../data/pharmacData';

interface SpeakersSectionProps {
  onOpenModal?: (tab: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact') => void;
  bgClassName?: string;
}

const CONFERENCE_TRACKS = [
  {
    track: 'Innovation & Automation',
    topic: 'Pharma 4.0, continuous processing, and smart plant modernization aligned with Revised Schedule M.',
  },
  {
    track: 'Sustainable Manufacturing',
    topic: 'Cleanroom HVAC optimization, WFI water conservation, green chemistry, and compliant waste management.',
  },
  {
    track: 'CDMO & Regulatory Excellence',
    topic: 'Global export readiness, sterile fill-finish scale-up, and evolving CDSCO & WHO-GMP quality frameworks.',
  },
];

export const SpeakersSection: React.FC<SpeakersSectionProps> = ({
  onOpenModal,
  bgClassName = 'bg-pharma-ice',
}) => {
  return (
    <section
      aria-labelledby="speakers-2027-heading"
      className={`section-pad ${bgClassName} text-slate-900 border-b border-slate-200`}
    >
      <div className="editorial-container space-y-7 text-left">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="editorial-kicker">
              IDMA (TNPKSB) Exclusive Conference
            </span>
            <h2
              id="speakers-2027-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              Speakers at 2027
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              Curated alongside {EVENT_DETAILS.associationPartner}, the 2027 technical conference
              convenes regulatory leaders, plant engineering heads, and CDMO strategists.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pharma-teal-mist border border-pharma-teal-border text-xs font-semibold text-pharma-teal shrink-0 self-start lg:self-auto">
            <Calendar className="w-3.5 h-3.5" />
            <span>Speaker Announcements Coming Soon</span>
          </div>
        </div>

        <div className="mobile-scroll-row-md md:grid-cols-3 md:gap-6">
          {CONFERENCE_TRACKS.map((item, idx) => (
            <div
              key={item.track}
              className="w-[80vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-start bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="w-10 h-10 rounded-full bg-pharma-teal-mist text-pharma-teal flex items-center justify-center shrink-0">
                    <Mic2 className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Track 0{idx + 1} &middot; 2027
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-pharma-navy font-heading leading-snug">
                  {item.track}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.topic}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-medium text-pharma-teal">Lineup To Be Announced</span>
                {onOpenModal && (
                  <button
                    type="button"
                    onClick={() => onOpenModal('visitor')}
                    className="font-semibold text-pharma-navy hover:text-pharma-crimson inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Get Updates</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
