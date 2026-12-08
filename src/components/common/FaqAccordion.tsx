import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-4 text-left"
            >
              <span className="text-base font-semibold text-pharma-navy">{item.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 mt-0.5 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-pharma-teal' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-3xl">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccordion;
