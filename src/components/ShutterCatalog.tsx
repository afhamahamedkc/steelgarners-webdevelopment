import { type KeyboardEvent, useState } from 'react';
import { Phone } from 'lucide-react';
import {
  BUSINESS,
  COPY,
  SHUTTER_ITEMS,
  type Lang,
  type ShutterCategory,
  buildWhatsAppUrl,
} from '../data/business';
import { WhatsAppIcon } from './Icons';
import { ResponsiveImage } from './ResponsiveImage';

interface ShutterCatalogProps {
  lang: Lang;
}

export function ShutterCatalog({ lang }: ShutterCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ShutterCategory>('all');
  const t = COPY[lang];

  const filters: Array<{ key: ShutterCategory; label: string }> = [
    { key: 'all', label: t.filterAll },
    { key: 'shop', label: t.filterShop },
    { key: 'heavy', label: t.filterHeavy },
    { key: 'materials', label: t.filterMaterials },
  ];

  const visibleItems =
    activeCategory === 'all'
      ? SHUTTER_ITEMS
      : SHUTTER_ITEMS.filter((item) => item.category === activeCategory);

  function navigateFilters(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const count = filters.length;
    const destinations: Record<string, number> = {
      ArrowLeft: (current + count - 1) % count,
      ArrowRight: (current + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const destination = destinations[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    const category = filters[destination].key;
    setActiveCategory(category);
    document.getElementById(`filter-${category}`)?.focus();
  }

  return (
    <section id="shutters" className="bg-surface py-16 sm:py-22 border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
            {t.shuttersEyebrow}
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
            {t.shuttersTitle}
          </h2>
          <p className="mt-3 text-[17px] sm:text-[18px] text-ink-muted leading-relaxed">
            {t.shuttersSubtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.shuttersTitle}
          className="mt-7 flex flex-wrap gap-2.5"
        >
          {filters.map((filter, index) => {
            const isSelected = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                id={`filter-${filter.key}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-controls="shutter-results"
                aria-selected={isSelected}
                onKeyDown={(event) => navigateFilters(event, index)}
                onClick={() => setActiveCategory(filter.key)}
                className={`min-h-[46px] px-5 rounded-md text-[15px] sm:text-[16px] font-bold border transition-colors ${
                  isSelected
                    ? 'bg-steel text-white border-steel'
                    : 'bg-canvas text-steel border-rule-strong hover:bg-galv'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div
          id="shutter-results"
          role="tabpanel"
          aria-labelledby={`filter-${activeCategory}`}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-lg border border-rule bg-canvas overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-galv border-b border-rule">
                <ResponsiveImage
                  name={item.image}
                  alt={lang === 'ml' ? item.imageAltMl : item.imageAltEn}
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 @container">
                <p className="text-[13px] font-bold tracking-[0.05em] uppercase text-rust">
                  {lang === 'ml' ? item.tagMl : item.tagEn}
                </p>

                <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-extrabold text-steel leading-snug">
                  {lang === 'ml' ? item.titleMl : item.titleEn}
                </h3>

                <p className="mt-2.5 text-[16px] sm:text-[17px] text-ink-muted leading-relaxed">
                  {lang === 'ml' ? item.descMl : item.descEn}
                </p>

                <dl className="mt-5 border-t border-rule divide-y divide-rule text-[15px] sm:text-[16px]">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.labelEn}
                      className="py-3 flex flex-col @sm:flex-row @sm:justify-between @sm:gap-4"
                    >
                      <dt className="font-semibold text-steel shrink-0">
                        {lang === 'ml' ? spec.labelMl : spec.labelEn}
                      </dt>
                      <dd className="text-ink-muted @sm:text-right">
                        {lang === 'ml' ? spec.valueMl : spec.valueEn}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto pt-6 flex flex-col @md:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(item.whatsappMsgEn)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="@md:flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[16px] text-center py-2 px-4 min-h-[48px] transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{t.askRateWa}</span>
                  </a>

                  <a
                    href={BUSINESS.telHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-surface hover:bg-galv text-steel border-2 border-steel font-bold text-[16px] px-5 min-h-[48px] transition-colors shrink-0"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.callShop}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
