import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MaterialsSection } from './components/MaterialsSection';
import { MobileActionBar } from './components/MobileActionBar';
import { OwnerAndProcess } from './components/OwnerAndProcess';
import { ShutterCatalog } from './components/ShutterCatalog';
import { SizeEstimator } from './components/SizeEstimator';
import type { Lang } from './data/business';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const position = useRef<{ section: Element; progress: number; headerHeight: number } | null>(null);

  // React mounts the targets after the browser's initial fragment lookup.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active && hash === window.location.hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => { active = false; };
  }, []);

  function toggleLanguage() {
    // Keep the reader in the same section as translated text reflows.
    const headerHeight = document.querySelector('header')?.offsetHeight ?? 0;
    for (const section of document.querySelectorAll('main > section, main + footer')) {
      const { top, bottom, height } = section.getBoundingClientRect();
      if (bottom > headerHeight) {
        position.current = { section, progress: (headerHeight - top) / height, headerHeight };
        break;
      }
    }
    setLang((prev) => (prev === 'en' ? 'ml' : 'en'));
  }

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    if (position.current) {
      const { section, progress, headerHeight } = position.current;
      const { top, height } = section.getBoundingClientRect();
      window.scrollBy({ top: top + height * progress - headerHeight, behavior: 'instant' });
      position.current = null;
    }
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header lang={lang} onToggleLang={toggleLanguage} />

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />
        <ShutterCatalog lang={lang} />
        <MaterialsSection lang={lang} />
        <OwnerAndProcess lang={lang} />
        <SizeEstimator lang={lang} />
        <FaqSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
      <MobileActionBar lang={lang} />
    </div>
  );
}

export default App;
