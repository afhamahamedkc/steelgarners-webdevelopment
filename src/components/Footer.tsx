import { MapPin, Phone } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { BrandMark, WhatsAppIcon } from './Icons';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-steel text-white border-t-4 border-rust pb-24 md:pb-10">
      <div className="slat-rule h-3 border-b border-white/10" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-11 h-11 shrink-0 ring-1 ring-white/20 rounded" />
              <div className="leading-tight">
                <p className="text-[22px] font-extrabold tracking-tight text-white">
                  {BUSINESS.name.toUpperCase()}
                </p>
                <p className="text-[14px] text-white/80">{t.brandSub}</p>
              </div>
            </div>
            <p className="mt-3 text-[15px] font-bold text-[#F28C5E]">{t.tagline}</p>
            <p className="mt-4 text-[16px] text-white/80 leading-relaxed max-w-md">
              {t.footerNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-[#F28C5E]">
              {t.footerQuickLinks}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[16px]">
              <li>
                <a href="#shutters" className="text-white/85 hover:text-white hover:underline">
                  {t.navShutters}
                </a>
              </li>
              <li>
                <a href="#materials" className="text-white/85 hover:text-white hover:underline">
                  {t.navMaterials}
                </a>
              </li>
              <li>
                <a href="#estimator" className="text-white/85 hover:text-white hover:underline">
                  {t.navEstimator}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/85 hover:text-white hover:underline">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-[#F28C5E]">
              {t.footerDirect}
            </p>
            <div className="mt-3.5 space-y-3 text-[16px]">
              <p className="font-bold text-white">{t.ownerDisplay}</p>
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center gap-2 font-extrabold text-[20px] text-white hover:text-[#F28C5E] tabular-nums transition-colors"
              >
                <Phone className="w-5 h-5 text-[#F28C5E] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-white/80 hover:text-white hover:underline leading-snug"
              >
                <MapPin className="w-5 h-5 text-[#F28C5E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{lang === 'ml' ? BUSINESS.addressFullMl : BUSINESS.addressFullEn}</span>
              </a>
              <a
                href={buildWhatsAppUrl(t.heroWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[15px] px-4 min-h-[44px] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{t.heroWaCta}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[14px] text-white/75">
          <p>
            © {year} {BUSINESS.name}, {BUSINESS.locality}. {t.footerRights}
          </p>
          <p>{t.topHours}</p>
        </div>
      </div>
    </footer>
  );
}
