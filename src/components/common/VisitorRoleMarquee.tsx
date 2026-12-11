import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { VISITOR_ROLE_CARDS, VisitorRoleCard } from '../../data/pharmacData';

interface VisitorRoleMarqueeProps {
  onOpenVisitorModal: () => void;
  bgClassName?: string;
  hideGuidelinesLink?: boolean;
}

const RoleTicket: React.FC<{ item: VisitorRoleCard; onClick: () => void }> = ({
  item,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative shrink-0 w-[175px] sm:w-[220px] h-[115px] sm:h-[145px] rounded-xl overflow-hidden bg-pharma-deep border border-slate-200/80 p-3 sm:p-4 flex items-end justify-center text-center shadow-sm"
  >
    <img
      src={item.image}
      alt={item.role}
      loading="lazy"
      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90"
    />
    <div
      className="absolute inset-0 bg-gradient-to-t from-[#061224]/95 via-[#061224]/45 to-[#061224]/15"
      aria-hidden="true"
    />
    <h3 className="relative z-10 text-xs sm:text-sm font-semibold text-white font-heading leading-snug text-center">
      {item.role}
    </h3>
  </button>
);

const ScrollingRow: React.FC<{
  items: VisitorRoleCard[];
  animationClass: string;
  onCardClick: () => void;
}> = ({ items, animationClass, onCardClick }) => {
  const loopItems = [...items, ...items];

  return (
    <div className="marquee-row relative overflow-hidden py-0.5">
      <div className={`flex w-max gap-3.5 ${animationClass}`}>
        {loopItems.map((item, idx) => (
          <RoleTicket key={`${item.id}-${idx}`} item={item} onClick={onCardClick} />
        ))}
      </div>
    </div>
  );
};

export const VisitorRoleMarquee: React.FC<VisitorRoleMarqueeProps> = ({
  onOpenVisitorModal,
  bgClassName = 'bg-white',
  hideGuidelinesLink = false,
}) => {
  const rowOne = VISITOR_ROLE_CARDS.slice(0, 15);
  const rowTwo = VISITOR_ROLE_CARDS.slice(15, 30);
  const fadeFrom = bgClassName === 'bg-pharma-ice' ? 'from-pharma-ice' : 'from-white';

  return (
    <section
      aria-labelledby="visitor-roles-heading"
      className={`section-pad ${bgClassName} text-slate-900 border-b border-slate-200 overflow-hidden`}
    >
      <div className="editorial-container mb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end text-left">
        <div className="lg:col-span-7 space-y-2">
          <span className="editorial-kicker">Buyer &amp; Delegate Attendance</span>
          <h2
            id="visitor-roles-heading"
            className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-pharma-navy font-heading leading-tight"
          >
            30 Decision-Maker Profiles Across the Southern Pharma Corridor
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 max-w-2xl leading-relaxed">
            10,000+ verified managing directors, plant heads, formulation scientists, QA/QC heads,
            and procurement managers from Tamil Nadu, Telangana, Karnataka, Andhra Pradesh, and
            Kerala.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
          <button
            type="button"
            onClick={onOpenVisitorModal}
            className="h-10 px-5 rounded-sm bg-pharma-teal hover:bg-pharma-teal-dark text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <span>Claim Trade Visitor Pass</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          {!hideGuidelinesLink && (
            <Link
              to="/for-visitors"
              className="h-10 px-4 rounded-sm border border-slate-300 hover:border-pharma-teal bg-white text-pharma-navy hover:text-pharma-teal text-xs font-semibold uppercase tracking-wider inline-flex items-center transition-colors"
            >
              Visitor Guidelines
            </Link>
          )}
        </div>
      </div>

      {/* Dual-Stream Role Marquee (Slowed Pace) */}
      <div className="relative space-y-3">
        <div className={`pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r ${fadeFrom} to-transparent z-10`} />
        <div className={`pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l ${fadeFrom} to-transparent z-10`} />

        <ScrollingRow
          items={rowOne}
          animationClass="animate-marquee-visitor-left"
          onCardClick={onOpenVisitorModal}
        />
        <ScrollingRow
          items={rowTwo}
          animationClass="animate-marquee-visitor-right"
          onCardClick={onOpenVisitorModal}
        />
      </div>
    </section>
  );
};
