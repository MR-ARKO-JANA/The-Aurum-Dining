import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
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

const WHATSAPP_BOOKING_PHONE = '919903249799';

function buildWhatsAppBookingUrl(outletName: string): string {
  const message = `--${outletName}--\nName: \nBooking For (How Many People): \nTime: `;
  return `https://wa.me/${WHATSAPP_BOOKING_PHONE}?text=${encodeURIComponent(message)}`;
}

export const OutletDetailPage: React.FC<OutletDetailPageProps> = ({
  outlet,
  onBack,
  onSelectOutlet,
}) => {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [prevGalleryIdx, setPrevGalleryIdx] = useState(0);
  const galleryImages = outlet.gallery;
  const whatsappBookingUrl =
    outlet.slug === 'ballygunge' ? null : buildWhatsAppBookingUrl(outlet.name);

  // Scroll to top & reset gallery index when switching outlets
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setGalleryIdx(0);
    setPrevGalleryIdx(0);
  }, [outlet.slug]);

  // Continuously cycle through the outlet's gallery photos with zero black gap
  useEffect(() => {
    if (galleryImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setGalleryIdx((prev) => {
        setPrevGalleryIdx(prev);
        return (prev + 1) % galleryImages.length;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [galleryImages.length]);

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
                src="/media/landinglogo.jpg"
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

          {whatsappBookingUrl && (
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Book a table at ${outlet.name} on WhatsApp`}
              className="group relative min-h-[46px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#11241B] via-[#163023] to-[#11241B] border border-[#D4AF37]/60 text-[#F5D77F] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 shadow-[0_6px_22px_rgba(0,0,0,0.45),0_0_16px_rgba(37,211,102,0.12)] hover:border-[#F5D77F] hover:shadow-[0_8px_26px_rgba(0,0,0,0.55),0_0_20px_rgba(212,175,55,0.25)] hover:brightness-110 transition-all shrink-0 self-start sm:self-auto"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366]/15 border border-[#25D366]/45 text-[#4ADE80] shrink-0 transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </span>
              <span>Book on WhatsApp</span>
            </a>
          )}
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

          <div
            className={`grid gap-5 mb-16 ${
              outlet.favourites.length >= 5
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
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
                        <span className="w-[74px] shrink-0 flex items-baseline justify-between font-semibold text-[#792D2B] tabular-nums">
                          <span>Rs</span>
                          <span className="text-right">{item.price}</span>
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
                {galleryImages.map((src, idx) => {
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
                {galleryImages.length > 1 && (
                  <div className="absolute bottom-3 inset-x-0 z-20 flex justify-center gap-1.5 pointer-events-none">
                    {galleryImages.map((src, idx) => (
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
                )}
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
    </div>
  );
};
