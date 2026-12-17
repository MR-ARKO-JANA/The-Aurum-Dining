import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  X,
  Utensils,
} from 'lucide-react';
import { OutletInfo, OUTLETS } from '../data/outletsData';
import { AurumEmblem } from './AurumEmblem';
import { FullMenuSection } from './FullMenuSection';

interface OutletDetailPageProps {
  outlet: OutletInfo;
  onBack: () => void;
  onSelectOutlet: (slug: OutletInfo['slug']) => void;
}

const OUTLET_GALLERY = [
  '/media/gallery-1.png',
  '/media/gallery-2.png',
  '/media/gallery-3.jpg',
  '/media/gallery-4.jpg',
  '/media/gallery-5.jpg',
  '/media/gallery-6.jpg',
  '/media/gallery-7.jpg',
  '/media/gallery-8.jpg',
];

export const OutletDetailPage: React.FC<OutletDetailPageProps> = ({
  outlet,
  onBack,
  onSelectOutlet,
}) => {
  const [showOffer, setShowOffer] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [prevGalleryIdx, setPrevGalleryIdx] = useState(0);

  // Continuously cycle through the 8 outlet gallery photos with zero black gap
  useEffect(() => {
    const timer = window.setInterval(() => {
      setGalleryIdx((prev) => {
        setPrevGalleryIdx(prev);
        return (prev + 1) % OUTLET_GALLERY.length;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  // Show active outlet offer once per outlet per session
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const key = `aurum_offer_${outlet.slug}`;
    if (sessionStorage.getItem(key) !== '1') {
      const timer = window.setTimeout(() => setShowOffer(true), 220);
      return () => window.clearTimeout(timer);
    } else {
      setShowOffer(false);
    }
  }, [outlet.slug]);

  const closeOffer = () => {
    sessionStorage.setItem(`aurum_offer_${outlet.slug}`, '1');
    setShowOffer(false);
  };

  // Lock scroll & support Escape key when offer modal is open
  useEffect(() => {
    if (!showOffer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOffer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showOffer]);

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F9F4EB] overflow-x-hidden">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#0D0B0A]/90 backdrop-blur-md border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-4 py-2 rounded-full border border-[#D4AF37]/45 bg-[#181412] text-xs font-semibold tracking-wider uppercase text-[#F5D77F] inline-flex items-center gap-2 hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to outlets</span>
          </button>

          <div className="flex items-center gap-2.5">
            {outlet.index === '01' ? (
              <AurumEmblem className="w-9 h-9" />
            ) : (
              <img
                src="/media/landinglogo.png"
                alt={outlet.name}
                className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/60"
              />
            )}
            <span className="font-display text-sm sm:text-base font-semibold tracking-wider gold-gradient-text">
              {outlet.index === '01' ? 'THE AURUM DINING' : outlet.name.toUpperCase()}
            </span>
          </div>
        </div>
      </header>

      {/* Branch Hero (Clean Photo, No Text Overlay) */}
      <section className="relative h-[46vh] min-h-[320px] max-h-[500px] w-full overflow-hidden">
        <img
          src={outlet.heroImage}
          alt={`${outlet.name} fine dining restaurant in ${outlet.area}`}
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
      </section>

      {/* Outlet Title + Breadcrumb + Location / Hours / Ambience & Bespoke Catering Details */}
      <section className="bg-[#181412] border-y border-[#D4AF37]/25 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D4AF37]/20 pb-6">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-[#F9F4EB]/60 mb-3 flex items-center gap-1.5">
              <button type="button" onClick={onBack} className="hover:text-[#F5D77F] transition-colors">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" onClick={onBack} className="hover:text-[#F5D77F] transition-colors">
                Outlets
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#F5D77F] font-medium">{outlet.name}</span>
            </nav>
            <span className="inline-block px-3.5 py-1 rounded-full border border-[#D4AF37]/50 bg-[#0D0B0A] text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F5D77F] mb-3">
              Outlet {outlet.index} • Est. {outlet.established}
            </span>
            <h1
              className="font-display font-semibold text-[#F9F4EB]"
              style={{ fontSize: 'clamp(1.85rem, 4vw, 3rem)' }}
            >
              {outlet.name}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-[#F5D77F]/85">{outlet.area}</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 aurum-card rounded-2xl p-6 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Restaurant Details
            </p>
            <p className="flex items-start gap-3 text-sm text-[#F9F4EB]/90">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{outlet.address}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-[#F9F4EB]/90">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{outlet.hours}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-[#F9F4EB]/90">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`tel:${outlet.phone.replace(/\s+/g, '')}`} className="hover:text-[#F5D77F]">
                {outlet.phone}
              </a>
            </p>
            <div className="pt-2">
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 aspect-[16/9] bg-[#0D0B0A]">
                <iframe
                  title={`${outlet.name} — ${outlet.area} Google Map`}
                  src={outlet.mapEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <a
                href={outlet.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full min-h-[44px] px-4 py-2 rounded-full gold-gradient-bg text-[#0D0B0A] text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 aurum-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ambience &amp; Bespoke Catering</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#F9F4EB]">
                {outlet.tagline}
              </h2>
              <p className="mt-2.5 text-sm text-[#F9F4EB]/80 leading-relaxed">
                {outlet.ambienceSummary}
              </p>
              <p className="mt-2.5 text-sm text-[#F5D77F]/85 leading-relaxed">
                {outlet.cateringSummary}
              </p>
            </div>
            <div className="pt-3 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#D4AF37] font-medium">{outlet.capacityLabel}</span>
              <button
                type="button"
                onClick={() => setShowOffer(true)}
                className="min-h-[38px] px-4 py-1.5 rounded-full border border-[#D4AF37]/50 text-[11px] font-semibold tracking-wider uppercase text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
              >
                View Outlet Offer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Favourites (3 Photo Cards) + Full Written Menu */}
      <section className="bg-[#F9F4EB] text-[#181412] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Guest Favourites */}
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#9E7B1E] mb-2">
              Guest Favourites
            </p>
            <h2
              className="font-display font-semibold text-[#0D0B0A]"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)' }}
            >
              Signature Plates at <span className="italic text-[#9E7B1E]">{outlet.name}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {outlet.favourites.map((fav) => (
              <div
                key={fav.name}
                className="rounded-2xl bg-[#FFFAF1] border border-[#DBC9AD] overflow-hidden shadow-sm"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={fav.image}
                    alt={fav.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-display text-lg font-semibold text-[#0D0B0A]">
                    {fav.name}
                  </h3>
                  <p className="text-xs text-[#9E7B1E] uppercase tracking-wider mt-0.5">
                    Guest favourite
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Full Written Menu (22 dishes, 2 columns on desktop, selectable HTML text, no ordering) */}
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#9E7B1E] mb-1">
                  Informational Showcase • 22 Dishes
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0D0B0A]">
                  Full Written Menu
                </h2>
              </div>
              <p className="text-xs text-[#181412]/65">
                Sample prices in INR per serving • Dine-in &amp; Bespoke Catering
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outlet.menuCategories.map((category) => (
                <div
                  key={category.title}
                  className="rounded-2xl bg-[#FFFAF1] border border-[#DBC9AD] p-6"
                >
                  <h3 className="font-display text-2xl font-semibold text-[#792D2B] pb-3 mb-4 border-b border-[#DBC9AD]/70 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-[#9E7B1E]" />
                    <span>{category.title}</span>
                  </h3>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 text-base text-[#29241E]"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="font-semibold text-[#792D2B] shrink-0">
                          Rs {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* About This Outlet (Text left, Outlet photo right) */}
          <div className="rounded-3xl bg-[#EFE6D5] border border-[#DBC9AD] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9E7B1E]">
                About This Outlet
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0D0B0A]">
                {outlet.name} — {outlet.area}
              </h3>
              <p className="text-sm sm:text-base text-[#29241E]/85 leading-relaxed">
                {outlet.story}
              </p>
              <div className="pt-2 text-xs sm:text-sm text-[#29241E]/80 space-y-1">
                <p>
                  <strong>Address:</strong> {outlet.address}
                </p>
                <p>
                  <strong>Hours:</strong> {outlet.hours}
                </p>
                <p>
                  <strong>Phone:</strong> {outlet.phone}
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#DBC9AD] bg-[#181412]">
                {OUTLET_GALLERY.map((src, idx) => {
                  const isActive = idx === galleryIdx;
                  const isPrev = idx === prevGalleryIdx && idx !== galleryIdx;
                  return (
                    <img
                      key={src}
                      src={src}
                      alt={`${outlet.name} — ${outlet.area} gallery ${idx + 1}`}
                      loading="eager"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out will-change-transform ${
                        isActive
                          ? 'opacity-100 scale-100 translate-x-0 z-10'
                          : isPrev
                          ? 'opacity-100 scale-[1.04] -translate-x-6 z-0'
                          : 'opacity-0 scale-105 translate-x-6 z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}
                <div className="absolute bottom-3 inset-x-0 z-20 flex justify-center gap-1.5 pointer-events-none">
                  {OUTLET_GALLERY.map((src, idx) => (
                    <span
                      key={src}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === galleryIdx
                          ? 'w-5 bg-[#F5D77F]'
                          : 'w-1.5 bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Gastronomy • INR (₹) Royal Menu & Prices inside the Outlet View */}
      <FullMenuSection />

      {/* Outlet Footer with Links to Other Branches */}
      <footer className="bg-[#0D0B0A] border-t border-[#D4AF37]/25 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F9F4EB]/75">
          <div>
            <p className="font-semibold text-[#F5D77F]">
              {outlet.name} — {outlet.area}
            </p>
            <p className="mt-0.5">
              {outlet.address} • {outlet.phone}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {OUTLETS.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectOutlet(other.slug)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full border text-xs transition-colors ${
                  other.slug === outlet.slug
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0D0B0A] font-semibold'
                    : 'border-[#D4AF37]/30 text-[#F9F4EB]/80 hover:border-[#D4AF37]'
                }`}
              >
                {other.name}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Promotional Offer Popup (PDF Page 3 spec: max-w 420px, 44px top-left X, Escape closes) */}
      <AnimatePresence>
        {showOffer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeOffer}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-label={`${outlet.name} special offer`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative w-full max-w-[420px] max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#FFFAF1] text-[#29241E] border border-[#D4AF37]/60 shadow-2xl"
            >
              {/* 44px Circular Close Button at Top-Left (12px from top & left) */}
              <button
                type="button"
                onClick={closeOffer}
                aria-label="Close special offer"
                className="absolute top-3 left-3 z-10 w-[44px] h-[44px] rounded-full bg-white text-[#792D2B] shadow-md flex items-center justify-center hover:bg-[#792D2B] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] w-full overflow-hidden bg-[#181412]">
                <img
                  src={outlet.offer.image}
                  alt={outlet.offer.dishName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 text-center">
                <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#792D2B]">
                  Today&apos;s Special Offer
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0D0B0A] mt-1.5">
                  {outlet.offer.dishName}
                </h3>
                <p className="font-display text-4xl font-bold text-[#792D2B] mt-2">
                  {outlet.offer.discount}
                </p>
                <p className="mt-2 text-xs text-[#29241E]/75">{outlet.offer.terms}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
