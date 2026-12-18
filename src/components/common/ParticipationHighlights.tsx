import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ModalTab } from '../forms/RegistrationModal';

interface ParticipationHighlightsProps {
  onOpenModal: (tab: ModalTab) => void;
}

interface HighlightCard {
  title: string;
  description: string;
  image: string;
  alt: string;
  actionTab: ModalTab;
}

const PARTICIPATION_HIGHLIGHTS: HighlightCard[] = [
  {
    title: 'Connect with Decision Makers',
    description:
      'Meet pharma leaders, procurement heads, buyers and key industry professionals.',
    image: '/assets/images/7-1.webp',
    alt: 'Pharmaceutical industry leaders and procurement heads at Pharmac South',
    actionTab: 'exhibitor',
  },
  {
    title: 'Showcase Your Innovation',
    description:
      'Present your products, technologies and solutions to a focused pharmaceutical audience.',
    image: '/assets/images/pavilion-02.jpg',
    alt: 'Pharmaceutical processing and cleanroom technology showcase',
    actionTab: 'exhibitor',
  },
  {
    title: 'Build Strategic Partnerships',
    description:
      'Connect with manufacturers, suppliers, distributors and potential business collaborators.',
    image: '/assets/images/4-1.webp',
    alt: 'Manufacturers and suppliers collaborating on the exhibition floor',
    actionTab: 'exhibitor',
  },
  {
    title: 'Explore New Markets',
    description:
      'Identify new customers, expand market reach and discover emerging business opportunities.',
    image: '/assets/images/1-1.webp',
    alt: 'Pharmac South exhibition pavilion welcoming Southern pharma buyers',
    actionTab: 'exhibitor',
  },
  {
    title: 'Discover Industry Advancements',
    description:
      'Explore new technologies, manufacturing solutions and developments across the pharma ecosystem.',
    image: '/assets/images/pharma-automation.jpg',
    alt: 'Pharma 4.0 automation, cleanroom engineering, and manufacturing advancements',
    actionTab: 'visitor',
  },
  {
    title: 'Strengthen Brand Visibility',
    description:
      'Position your business, build industry recognition and stay connected with key stakeholders.',
    image: '/assets/images/10-1.webp',
    alt: 'Pharmac South conference and brand visibility showcase',
    actionTab: 'exhibitor',
  },
];

export const ParticipationHighlights: React.FC<ParticipationHighlightsProps> = ({
  onOpenModal,
}) => {
  return (
    <section
      aria-labelledby="participation-highlights-heading"
      className="section-pad bg-pharma-ice text-slate-900 border-b border-slate-200"
    >
      <div className="editorial-container space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <span className="editorial-kicker">Why Pharmac South</span>
            <h2
              id="participation-highlights-heading"
              className="text-2xl sm:text-3xl font-bold text-pharma-navy font-heading leading-tight"
            >
              Built for Commercial Outcomes Across the Pharma Value Chain
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {PARTICIPATION_HIGHLIGHTS.map((card, idx) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onOpenModal(card.actionTab)}
              className={`group relative min-h-[205px] sm:min-h-[320px] rounded-xl sm:rounded-2xl overflow-hidden bg-pharma-deep text-left p-3.5 sm:p-6 flex-col justify-end shadow-sm hover:shadow-[0_18px_40px_-16px_rgba(11,31,58,0.35)] transition-shadow ${
                idx >= 4 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Bottom-Only Gradient Scrim — Keeps Top Photography Clear */}
              <div
                className="absolute inset-x-0 bottom-0 h-[68%] sm:h-[62%] bg-gradient-to-t from-[#061224]/95 via-[#061224]/75 to-transparent"
                aria-hidden="true"
              />

              {/* Bottom-Aligned Title, Copy & Arrow Circle */}
              <div className="relative z-10 flex items-end justify-between gap-2 sm:gap-4">
                <div className="space-y-1 sm:space-y-1.5 max-w-[19rem]">
                  <h3 className="text-sm sm:text-xl font-bold text-white font-heading leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-slate-100 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {card.description}
                  </p>
                </div>
                <span
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white text-pharma-navy group-hover:bg-pharma-teal group-hover:text-white flex items-center justify-center shrink-0 shadow-sm transition-colors"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
