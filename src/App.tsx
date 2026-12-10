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

export function App() {
  return (
    <MotionConfig reducedMotion="never">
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
          <AmbienceCatering />
          <FaqSection />
        </main>
        <LuxuryFooter />
        <ScrollProgressAndWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
