import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXHIBITOR_LOGO_ROWS, PartnerLogoItem } from '../../data/pharmacData';

interface ExhibitorLogoMarqueeProps {
  onOpenExhibitorModal?: () => void;
}

const LogoSlot: React.FC<{ item: PartnerLogoItem }> = ({ item }) => (
  <div className="shrink-0 w-52 sm:w-60 h-16 px-5 bg-white border border-slate-200/80 rounded-sm flex items-center justify-center select-none">
    {item.logoUrl ? (
      <img
        src={item.logoUrl}
        alt={item.name}
        className="h-9 sm:h-10 w-auto max-w-[170px] object-contain"
        loading="lazy"
      />
    ) : (
      <div className="text-center min-w-0">
        <p className="text-xs sm:text-[13px] font-semibold text-pharma-navy font-heading truncate">
          {item.name}
        </p>
        <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.category}</p>
      </div>
    )}
  </div>
);

const MarqueeRow: React.FC<{
  items: PartnerLogoItem[];
  animationClass: string;
}> = ({ items, animationClass }) => {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-row relative overflow-hidden py-1">
      <div className={`flex w-max gap-3.5 ${animationClass}`}>
        {repeated.map((item, idx) => (
          <LogoSlot key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
};

export const ExhibitorLogoMarquee: React.FC<ExhibitorLogoMarqueeProps> = ({
  onOpenExhibitorModal,
}) => {
  const [row1, row2, row3] = EXHIBITOR_LOGO_ROWS;

  return (
    <section className="py-10 sm:py-12 bg-pharma-ice border-b border-slate-200 overflow-hidden">
      <div className="editorial-container mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left">
        <p className="text-xs sm:text-sm font-medium text-slate-600">
          Participating exhibitors, associations &amp; ecosystem partners
        </p>
        {onOpenExhibitorModal && (
          <button
            type="button"
            onClick={onOpenExhibitorModal}
            className="text-xs font-semibold text-pharma-cobalt hover:text-pharma-navy inline-flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>Join 200+ Exhibitors</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="relative space-y-2.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-pharma-ice to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-pharma-ice to-transparent z-10" />

        <MarqueeRow items={row1} animationClass="animate-marquee-left" />
        <MarqueeRow items={row2} animationClass="animate-marquee-right" />
        <MarqueeRow items={row3} animationClass="animate-marquee-left-slow" />
      </div>
    </section>
  );
};
