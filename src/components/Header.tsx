import { useState } from 'react';
import { Clock, Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { BrandMark, WhatsAppIcon } from './Icons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = COPY[lang];

  const navLinks = [
    { href: '#shutters', label: t.navShutters },
    { href: '#materials', label: t.navMaterials },
    { href: '#estimator', label: t.navEstimator },
    { href: '#contact', label: t.navContact },
  ];

  return (
    <header className="sticky top-0 z-40">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-rust focus:px-4 focus:py-2 focus:text-white focus:font-bold"
      >
        Skip to content
      </a>
      {/* Slim Utility Strip */}
      <div className="bg-steel text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-white/90">
            <a
              href="#contact"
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
            aria-label={t.langAria}
            className="inline-flex items-center gap-1.5 rounded bg-white/12 hover:bg-white/22 border border-white/25 px-3 py-1 text-sm font-semibold text-white transition-colors shrink-0"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.langSwitch}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-surface/98 backdrop-blur-xs border-b border-rule shadow-[0_1px_2px_rgba(22,32,42,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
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
              <span className="block text-[13px] font-medium text-ink-muted">
                {t.brandSub}
              </span>
            </div>
          </a>

          {/* Simple Single-Level Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2.5 rounded-md text-[16px] font-semibold text-steel hover:bg-galv hover:text-rust transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Direct Phone Button + Labeled Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS.telHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[16px] px-5 min-h-[48px] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{BUSINESS.phoneShort}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center gap-2 rounded-md border-2 border-steel text-steel hover:bg-galv font-bold text-[15px] px-3.5 min-h-[46px] transition-colors"
            >
              {menuOpen ? (
                <>
                  <X className="w-5 h-5" aria-hidden="true" />
                  <span>{t.menuClose}</span>
                </>
              ) : (
                <>
                  <Menu className="w-5 h-5" aria-hidden="true" />
                  <span>{t.menuOpen}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clear Large-Button Mobile Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-rule bg-surface px-4 pt-3 pb-5 shadow-md"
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
                  <span className="text-ink-muted text-lg" aria-hidden="true">
                    →
                  </span>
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
              {t.topHours} · {BUSINESS.owner}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
