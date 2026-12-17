import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COPY,
  MATERIAL_ITEMS,
  THICKNESS_OPTIONS,
  type Lang,
  buildWhatsAppUrl,
} from '../data/business';
import { WhatsAppIcon } from './Icons';
import { ResponsiveImage } from './ResponsiveImage';

interface MaterialsSectionProps {
  lang: Lang;
}

export function MaterialsSection({ lang }: MaterialsSectionProps) {
  const [photoTab, setPhotoTab] = useState<'warehouse' | 'spares'>('warehouse');
  const t = COPY[lang];
  const stockColumns = lang === 'ml'
    ? 'sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_7rem]'
    : 'sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_5.75rem]';

  return (
    <section id="materials" className="bg-canvas py-16 sm:py-22 border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
            {t.materialsEyebrow}
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
            {t.materialsTitle}
          </h2>
          <p className="mt-3 text-[17px] sm:text-[18px] text-ink-muted leading-relaxed">
            {t.materialsSubtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-bold text-steel">{t.thicknessLabel}</span>
            {THICKNESS_OPTIONS.map((gauge) => (
              <span
                key={gauge}
                className="inline-flex min-h-[34px] items-center rounded-md border border-rule-strong bg-surface px-3 text-[15px] font-extrabold text-steel tabular-nums"
              >
                {gauge}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-5">
            <div className="rounded-lg border border-rule-strong bg-surface overflow-hidden">
              <div className="grid grid-cols-2 border-b border-rule">
                <button
                  type="button"
                  aria-pressed={photoTab === 'warehouse'}
                  onClick={() => setPhotoTab('warehouse')}
                  className={`py-3.5 px-3 text-[14px] sm:text-[15px] font-bold text-center transition-colors ${
                    photoTab === 'warehouse'
                      ? 'bg-steel text-white'
                      : 'bg-galv text-steel hover:bg-rule/60'
                  }`}
                >
                  {t.tabWarehouse}
                </button>
                <button
                  type="button"
                  aria-pressed={photoTab === 'spares'}
                  onClick={() => setPhotoTab('spares')}
                  className={`py-3.5 px-3 text-[14px] sm:text-[15px] font-bold text-center border-l border-rule transition-colors ${
                    photoTab === 'spares'
                      ? 'bg-steel text-white'
                      : 'bg-galv text-steel hover:bg-rule/60'
                  }`}
                >
                  {t.tabSpares}
                </button>
              </div>

              <div className="aspect-[16/10] w-full bg-galv overflow-hidden">
                <ResponsiveImage
                  key={photoTab}
                  name={photoTab === 'warehouse' ? 'shutter-materials' : 'shutter-spares'}
                  alt={photoTab === 'warehouse'
                    ? 'Bundled galvanized iron rolling shutter slat strips, side channels, pipes, and red-oxide angle bars'
                    : 'Rolling shutter spare parts including coiled helical tension springs, pulley box, center lock with keys, bearings, and brackets'}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="photo-change w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="rounded-lg border border-rule-strong bg-surface p-6">
              <h3 className="text-[19px] font-extrabold text-steel leading-snug">
                {t.bulkTitle}
              </h3>
              <p className="mt-2 text-[16px] text-ink-muted leading-relaxed">
                {t.bulkDesc}
              </p>
              <a
                href={buildWhatsAppUrl(t.bulkWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[16px] px-5 min-h-[50px] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{t.bulkCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-rule-strong bg-surface overflow-hidden wrap-anywhere">
            <div className={`hidden sm:grid ${stockColumns} gap-4 bg-steel text-white px-6 py-3.5 text-[14px] font-bold tracking-[0.04em] uppercase`}>
              <div>{t.colItem}</div>
              <div>{t.colSpec}</div>
              <div className="text-right">{t.colAction}</div>
            </div>

            <ul className="divide-y divide-rule">
              {MATERIAL_ITEMS.map((item) => {
                const msg = `Hello Steel Garners, please share today's price and stock for: ${item.nameEn} (${item.specEn}).`;
                return (
                  <li
                    key={item.nameEn}
                    className="px-5 sm:px-6 py-4.5 hover:bg-canvas/70 transition-colors"
                  >
                    <div className={`grid grid-cols-1 ${stockColumns} gap-2.5 sm:gap-4 items-start sm:items-center`}>
                      <div>
                        <p className="text-[17px] font-bold text-steel leading-snug">
                          {lang === 'ml' ? item.nameMl : item.nameEn}
                        </p>
                        <p className="mt-0.5 text-[15px] text-ink-muted leading-snug">
                          {lang === 'ml' ? item.useMl : item.useEn}
                        </p>
                      </div>

                      <div>
                        <span className="inline-block text-[14px] sm:text-[15px] font-semibold text-steel bg-galv px-2.5 py-1 rounded border border-rule">
                          {lang === 'ml' ? item.specMl : item.specEn}
                        </span>
                      </div>

                      <div className="sm:text-right pt-1 sm:pt-0">
                        <a
                          href={buildWhatsAppUrl(msg)}
                          aria-label={`${t.inquireBtn}: ${lang === 'ml' ? item.nameMl : item.nameEn}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[15px] font-bold text-rust hover:text-rust-dark underline underline-offset-4 decoration-rust/50 hover:decoration-rust min-h-[36px]"
                        >
                          <span>{t.inquireBtn}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
