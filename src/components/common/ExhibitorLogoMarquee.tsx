import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXHIBITOR_LOGO_3ROWS, ExhibitorLogoAsset } from '../../data/exhibitorLogos';

interface ExhibitorLogoMarqueeProps {
  onOpenExhibitorModal?: () => void;
  kicker?: string;
  title?: string;
  ctaLabel?: string;
  compact?: boolean;
  bgClassName?: string;
}

const LogoSlot: React.FC<{ item: ExhibitorLogoAsset }> = ({ item }) => (
  <div className="shrink-0 h-16 sm:h-20 md:h-[88px] px-2 flex items-center justify-center select-none">
    <img
      src={item.logoUrl}
      alt={item.name}
      className="h-[52px] sm:h-[64px] md:h-[72px] w-auto max-w-[190px] sm:max-w-[220px] object-contain"
      loading="lazy"
      decoding="async"
    />
  </div>
);

const MarqueeRow: React.FC<{
  items: ExhibitorLogoAsset[];
  animationClass: string;
}> = ({ items, animationClass }) => {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-row relative overflow-hidden py-1">
      <div className={`flex w-max items-center gap-6 sm:gap-10 ${animationClass}`}>
        {repeated.map((item, idx) => (
          <LogoSlot key={`${item.name}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
};

export const ExhibitorLogoMarquee: React.FC<ExhibitorLogoMarqueeProps> = ({
  onOpenExhibitorModal,
  kicker,
  title,
  ctaLabel = 'Join 150+ Exhibitors',
  compact = false,
  bgClassName = 'bg-white',
}) => {
  const [row1, row2, row3] = EXHIBITOR_LOGO_3ROWS;
  const fadeFrom =
    bgClassName === 'bg-pharma-ice'
      ? 'from-pharma-ice'
      : bgClassName === 'bg-pharma-teal-mist'
        ? 'from-pharma-teal-mist'
        : 'from-white';

  return (
    <section
      className={`${compact ? 'py-5 sm:py-6' : 'py-6 sm:py-8'} ${bgClassName} border-b border-slate-200 overflow-hidden`}
    >
      <div className="editorial-container mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left">
        <div>
          {kicker && <span className="editorial-kicker mb-1">{kicker}</span>}
          <p className={title ? 'text-xl sm:text-2xl font-bold text-pharma-navy font-heading' : 'text-sm font-medium text-slate-700'}>
            {title || 'Leading exhibitors, associations & ecosystem partners'}
          </p>
        </div>
        {onOpenExhibitorModal && (
          <button
            type="button"
            onClick={onOpenExhibitorModal}
            className="text-xs sm:text-sm font-semibold text-pharma-teal hover:text-pharma-navy inline-flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="relative space-y-3 sm:space-y-4">
        <div className={`pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r ${fadeFrom} to-transparent z-10`} />
        <div className={`pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l ${fadeFrom} to-transparent z-10`} />

        <MarqueeRow items={row1} animationClass="animate-marquee-logos-left" />
        <MarqueeRow items={row2} animationClass="animate-marquee-logos-right" />
        <MarqueeRow items={row3} animationClass="animate-marquee-logos-left-slow" />
      </div>
    </section>
  );
};
