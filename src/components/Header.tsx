import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { BrandMark, WhatsAppIcon } from './Icons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const MenuIcon = menuOpen ? X : Menu;
  const t = COPY[lang];

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    function close() {
      setMenuOpen(false);
    }
    function dismissOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      close();
      toggle.current?.focus();
    }

    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '#shutters', label: t.navShutters },
    { href: '#materials', label: t.navMaterials },
    { href: '#estimator', label: t.navEstimator },
    { href: '#contact', label: t.navContact },
  ];

  return (
    <header ref={header} className="sticky top-0 z-50">
      <a
        href="#main-content"
        onClick={() => setMenuOpen(false)}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-rust focus:px-4 focus:py-2 focus:text-white focus:font-bold"
      >
        Skip to content
      </a>
      <div className="bg-steel text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-white/90 max-[22.5rem]:text-xs sm:max-md:text-xs sm:max-md:gap-x-3">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-medium"
            >
              <MapPin className="w-4 h-4 text-[#F28C5E] shrink-0" aria-hidden="true" />
              <span>{t.brandSub}</span>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-white/85">
              <Clock className="w-4 h-4 text-[#F28C5E] shrink-0" aria-hidden="true" />
              <span>{t.topHours}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            title={t.langAria}
            className="inline-flex items-center gap-1.5 rounded bg-white/12 hover:bg-white/22 border border-white/25 px-2 min-[22.5rem]:px-3 py-1 text-sm font-semibold text-white transition-colors shrink-0"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span lang={lang === 'en' ? 'ml' : 'en'}>{t.langSwitch}</span>
          </button>
        </div>
      </div>

      <div className="bg-surface/98 backdrop-blur-xs border-b border-rule shadow-[0_1px_2px_rgba(22,32,42,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2.5 lg:gap-4">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 group"
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark className="w-11 h-11 shrink-0" />
            <div className="leading-tight">
              <span className="block text-[20px] sm:text-[22px] font-extrabold tracking-tight text-steel group-hover:text-rust transition-colors">
                {BUSINESS.name.toUpperCase()}
              </span>
              <span className="block text-[13px] max-[22.5rem]:text-xs font-medium text-ink-muted">
                {t.brandSub}
              </span>
            </div>
          </a>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`py-2.5 rounded-md font-semibold text-steel hover:bg-galv hover:text-rust transition-colors ${
                  lang === 'ml' ? 'px-2 text-sm min-[72rem]:px-4 min-[72rem]:text-base' : 'px-4 text-base'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={BUSINESS.telHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[16px] px-5 min-h-[48px] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{BUSINESS.phoneShort}</span>
            </a>

            <button
              ref={toggle}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center gap-2 rounded-md border-2 border-steel text-steel hover:bg-galv font-bold text-[15px] px-2.5 min-[22.5rem]:px-3.5 min-h-[46px] transition-colors"
            >
              <MenuIcon className="w-5 h-5" aria-hidden="true" />
              <span className={lang === 'ml' ? 'hidden min-[28rem]:inline' : 'hidden min-[22.5rem]:inline'}>
                {menuOpen ? t.menuClose : t.menuOpen}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden absolute inset-x-0 top-full overflow-y-auto overscroll-contain border-t border-rule bg-surface px-4 pt-3 pb-5 shadow-md reveal"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-rule">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 px-2 text-[18px] font-bold text-steel hover:text-rust flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="size-5 text-ink-muted" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[17px] min-h-[52px] px-4 tabular-nums"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(t.heroWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[17px] min-h-[52px] px-4"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{t.heroWaCta}</span>
              </a>
            </div>
            <p className="mt-3 text-center text-sm text-ink-muted">
              {t.topHours} · {t.ownerDisplay}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
