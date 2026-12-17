import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroReveal } from './components/IntroReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignaturePlatter } from './components/SignaturePlatter';
import { FourMoments } from './components/FourMoments';
import { FlameBestSellers } from './components/FlameBestSellers';
import { OurStoryFilm } from './components/OurStoryFilm';
import { AmbienceCatering } from './components/AmbienceCatering';
import { FaqSection } from './components/FaqSection';
import { LuxuryFooter } from './components/LuxuryFooter';
import { ScrollProgressAndWhatsApp } from './components/ScrollProgressAndWhatsApp';
import { OutletDetailPage } from './components/OutletDetailPage';
import { OUTLETS, OutletInfo } from './data/outletsData';
import { applyPageSeo } from './utils/seo';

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

  useEffect(() => {
    if (activeOutlet) {
      applyPageSeo({
        title: `${activeOutlet.name} — ${activeOutlet.area} | Menu, Offers & Location | The Lay Lawn`,
        description: `Explore ${activeOutlet.name} (${activeOutlet.area}) — ${activeOutlet.tagline}. View full multi-cuisine menu with INR prices, dine-in offers, ambience & directions. Call ${activeOutlet.phone}.`,
        path: `/outlets/${activeOutlet.slug}`,
        image: activeOutlet.heroImage,
        breadcrumbName: activeOutlet.name,
      });
    } else {
      applyPageSeo({
        title: 'The Lay Lawn | Fine Dining Restaurant in New Town Action Area II, Kolkata',
        description:
          'The Lay Lawn — fine dining & multi-cuisine restaurant in New Town Action Area II, Rajarhat, Kolkata. Enjoy Royal Bengali, Mughlai, Chinese & Continental dining, family dinners, celebrations & bespoke catering. Call +91 9903249799.',
        path: '/',
        image: '/media/landingpic.png',
      });
    }
  }, [activeOutlet]);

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
            <AmbienceCatering onSelectOutlet={handleSelectOutlet} />
            <FaqSection />
          </main>
          <LuxuryFooter />
        </div>
      )}
      <ScrollProgressAndWhatsApp />
    </MotionConfig>
  );
}

export default App;
