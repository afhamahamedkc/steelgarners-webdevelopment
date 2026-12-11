import { Phone, Ruler, ShieldCheck, UserCheck, Wrench } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = COPY[lang];

  const trustItems = [
    { icon: UserCheck, title: t.trust1Title, sub: t.trust1Sub },
    { icon: ShieldCheck, title: t.trust2Title, sub: t.trust2Sub },
    { icon: Ruler, title: t.trust3Title, sub: t.trust3Sub },
    { icon: Wrench, title: t.trust4Title, sub: t.trust4Sub },
  ];

  return (
    <section id="top" className="bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Plain-Spoken High-Contrast Intro */}
          <div className="lg:col-span-6">
            <p className="text-[13px] sm:text-[14px] font-bold tracking-[0.07em] text-rust uppercase border-l-4 border-rust pl-3">
              {t.heroEyebrow}
            </p>

            <h1
              className={`mt-4 font-extrabold text-steel tracking-tight ${
                lang === 'ml'
                  ? 'text-[32px] sm:text-[42px] leading-[1.24]'
                  : 'text-[36px] sm:text-[48px] xl:text-[52px] leading-[1.1]'
              }`}
            >
              {t.heroTitle}
            </h1>

            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-ink-muted max-w-xl">
              {t.heroSubtitle}
            </p>

            {/* Primary Thumb-Friendly Actions */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[17px] sm:text-[18px] px-6 min-h-[56px] transition-colors tabular-nums shadow-xs"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.heroCallCta}</span>
              </a>

              <a
                href={buildWhatsAppUrl(t.heroWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[17px] sm:text-[18px] px-6 min-h-[56px] transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>{t.heroWaCta}</span>
              </a>
            </div>

            {/* Quiet Factual Summary Row */}
            <dl className="mt-8 pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <div>
                <dt className="text-[15px] font-bold text-steel">{t.heroFact1Title}</dt>
                <dd className="mt-0.5 text-[14px] text-ink-muted">{t.heroFact1Sub}</dd>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-5">
                <dt className="text-[15px] font-bold text-steel">{t.heroFact2Title}</dt>
                <dd className="mt-0.5 text-[14px] text-ink-muted">{t.heroFact2Sub}</dd>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-5">
                <dt className="text-[15px] font-bold text-steel">{t.heroFact3Title}</dt>
                <dd className="mt-0.5 text-[14px] text-ink-muted">{t.heroFact3Sub}</dd>
              </div>
            </dl>
          </div>

          {/* Framed Architectural Photograph */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-rule-strong bg-steel shadow-sm">
              <div className="aspect-[16/11] w-full overflow-hidden bg-galv">
                <img
                  src="./images/hero-shutter.jpg"
                  alt="Newly fitted galvanized iron rolling shutters on a commercial shopfront in Kerala"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="bg-steel text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-t-2 border-rust">
                <span className="text-[13px] font-bold tracking-[0.06em] uppercase text-white">
                  {t.heroCaptionTop}
                </span>
                <span className="text-[14px] text-white/85">{t.heroCaptionSub}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Industrial Slate Assurance Band */}
      <div className="bg-steel text-white slat-rule border-y border-steel-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                  <div className="mt-0.5 w-10 h-10 rounded bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#F28C5E]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-white leading-snug">{item.title}</p>
                    <p className="mt-0.5 text-[14px] text-white/80 leading-snug">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
