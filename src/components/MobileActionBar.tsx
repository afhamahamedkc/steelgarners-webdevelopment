import { Phone } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

interface MobileActionBarProps {
  lang: Lang;
}

export function MobileActionBar({ lang }: MobileActionBarProps) {
  const t = COPY[lang];

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-surface border-t-2 border-steel px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(22,32,42,0.14)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-[22.5rem]:[&>a]:px-1 max-[22.5rem]:[&>a]:text-sm">
        <a
          href={BUSINESS.telHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[16px] min-h-[50px] px-3"
        >
          <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.mobileCall}</span>
        </a>
        <a
          href={buildWhatsAppUrl(t.heroWaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[16px] min-h-[50px] px-3"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>{t.mobileWa}</span>
        </a>
      </div>
    </div>
  );
}
