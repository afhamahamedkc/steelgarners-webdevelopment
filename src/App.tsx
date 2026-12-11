import { useEffect, useState } from 'react';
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

  useEffect(() => {
    document.documentElement.lang = lang === 'ml' ? 'ml' : 'en';
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ml' : 'en'))}
      />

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
