import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroReveal } from './components/IntroReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignaturePlatter } from './components/SignaturePlatter';
import { FourMoments } from './components/FourMoments';
import { FlameBestSellers } from './components/FlameBestSellers';
import { OurStoryFilm } from './components/OurStoryFilm';
import { FullMenuSection } from './components/FullMenuSection';
import { AmbienceCatering } from './components/AmbienceCatering';
import { FaqSection } from './components/FaqSection';
import { LuxuryFooter } from './components/LuxuryFooter';
import { ScrollProgressAndWhatsApp } from './components/ScrollProgressAndWhatsApp';
import { OutletDetailPage } from './components/OutletDetailPage';
import { OUTLETS, OutletInfo } from './data/outletsData';

function getSlugFromPath(pathname: string): OutletInfo['slug'] | null {
  const match = pathname.match(/^\/outlets\/(kolkata|salt-lake|ballygunge)\/?$/i);
  return match ? (match[1].toLowerCase() as OutletInfo['slug']) : null;
}

export function App() {
  const [activeOutletSlug, setActiveOutletSlug] = useState<OutletInfo['slug'] | null>(() =>
    typeof window !== 'undefined' ? getSlugFromPath(window.location.pathname) : null
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveOutletSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectOutlet = (slug: OutletInfo['slug']) => {
    window.history.pushState({}, '', `/outlets/${slug}`);
    setActiveOutletSlug(slug);
  };

  const handleBackToOutlets = () => {
    window.history.pushState({}, '', '/');
    setActiveOutletSlug(null);
    window.setTimeout(() => {
      document.getElementById('ambience')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const activeOutlet = activeOutletSlug
    ? OUTLETS.find((o) => o.slug === activeOutletSlug) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="never">
      {activeOutlet ? (
        <OutletDetailPage
          outlet={activeOutlet}
          onBack={handleBackToOutlets}
          onSelectOutlet={handleSelectOutlet}
        />
      ) : (
        <div className="min-h-screen bg-[#0D0B0A] text-[#F9F4EB] overflow-x-hidden">
          <IntroReveal />
          <Navbar />
          <main>
            <HeroSection />
            <SignaturePlatter />
            <FourMoments />
            <FlameBestSellers />
            <OurStoryFilm />
            <FullMenuSection />
            <AmbienceCatering onSelectOutlet={handleSelectOutlet} />
            <FaqSection />
          </main>
          <LuxuryFooter />
          <ScrollProgressAndWhatsApp />
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
