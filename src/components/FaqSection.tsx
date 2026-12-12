import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { COPY, FAQ_ITEMS, type Lang } from '../data/business';

interface FaqSectionProps {
  lang: Lang;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = COPY[lang];

  return (
    <section className="bg-surface py-16 sm:py-22 border-b border-rule">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
            {t.faqEyebrow}
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="mt-8 border-t border-rule-strong divide-y divide-rule">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-answer-${idx}`;
            return (
              <div key={item.qEn}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="text-[18px] sm:text-[19px] font-bold text-steel group-hover:text-rust transition-colors leading-snug">
                    {lang === 'ml' ? item.qMl : item.qEn}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-steel text-white border-steel'
                        : 'bg-canvas text-steel border-rule-strong group-hover:bg-galv'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={`grid motion-safe:transition-[grid-template-rows] duration-200 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-2 sm:pr-12 text-[16px] sm:text-[17px] text-ink-muted leading-[1.7]">
                      {lang === 'ml' ? item.aMl : item.aEn}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
