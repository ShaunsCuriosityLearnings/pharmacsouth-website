import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { VISITOR_ROLE_CARDS, VisitorRoleCard } from '../../data/pharmacData';

interface VisitorRoleMarqueeProps {
  onOpenVisitorModal: () => void;
}

const getDomainLabel = (numStr: string): string => {
  const n = Number(numStr);
  if (n <= 4 || n === 24) return 'EXECUTIVE & PLANT';
  if (n <= 9 || n === 13 || n === 21 || n === 22 || n === 28 || n === 29) return 'R&D, QA & REGULATORY';
  if (n === 12 || n === 25 || n === 26 || n === 30) return 'ENGINEERING & OPS';
  return 'SOURCING & COMMERCIAL';
};

const RoleTicket: React.FC<{ item: VisitorRoleCard; onClick: () => void }> = ({
  item,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="group shrink-0 w-[265px] sm:w-[285px] bg-white border border-slate-300 hover:border-pharma-navy p-4 text-left flex flex-col justify-between gap-3 transition-colors"
  >
    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
      <span className="text-[11px] font-mono font-semibold text-pharma-crimson tabular-nums">
        ROLE {item.number}
      </span>
      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
        {getDomainLabel(item.number)}
      </span>
    </div>

    <div className="space-y-1">
      <h3 className="text-sm font-bold text-pharma-navy group-hover:text-pharma-cobalt font-heading leading-snug transition-colors">
        {item.role}
      </h3>
      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{item.focus}</p>
    </div>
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
}) => {
  const rowOne = VISITOR_ROLE_CARDS.slice(0, 15);
  const rowTwo = VISITOR_ROLE_CARDS.slice(15, 30);

  return (
    <section
      aria-labelledby="visitor-roles-heading"
      className="section-pad bg-pharma-warm text-slate-900 border-b border-slate-200 overflow-hidden"
    >
      <div className="editorial-container mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end text-left">
        <div className="lg:col-span-7 space-y-2">
          <span className="editorial-kicker">03 / Buyer &amp; Delegate Attendance</span>
          <h2
            id="visitor-roles-heading"
            className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-pharma-navy font-heading leading-tight"
          >
            30 Decision-Maker Profiles Across the Southern Pharma Corridor
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            10,000+ verified managing directors, plant heads, formulation scientists, QA/QC heads,
            and procurement managers from Tamil Nadu, Telangana, Karnataka, Andhra Pradesh, and
            Kerala.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
          <button
            type="button"
            onClick={onOpenVisitorModal}
            className="h-10 px-5 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <span>Claim Trade Visitor Pass</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <Link
            to="/for-visitors"
            className="h-10 px-4 border border-slate-300 hover:border-pharma-navy bg-white text-pharma-navy text-xs font-semibold uppercase tracking-wider inline-flex items-center transition-colors"
          >
            Visitor Guidelines
          </Link>
        </div>
      </div>

      {/* Dual-Stream Architectural Role Ledger */}
      <div className="relative space-y-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-pharma-warm to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-pharma-warm to-transparent z-10" />

        <ScrollingRow
          items={rowOne}
          animationClass="animate-marquee-left-cards"
          onCardClick={onOpenVisitorModal}
        />
        <ScrollingRow
          items={rowTwo}
          animationClass="animate-marquee-right-cards"
          onCardClick={onOpenVisitorModal}
        />
      </div>
    </section>
  );
};
