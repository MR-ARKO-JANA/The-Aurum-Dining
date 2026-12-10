import React, { useState } from 'react';
import { Film, Phone, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/showcaseData';

export const OurStoryFilm: React.FC = () => {
  const [activeReel, setActiveReel] = useState<'cooking' | 'plating'>('cooking');

  return (
    <section
      id="our-story"
      className="relative z-20 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#181412] border-t border-[#D4AF37]/30 py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* 45% Story Column (5 cols on 12-col grid) */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D4AF37]">
              Our Story • Inside The Kitchen
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.85rem)' }}
            >
              Crafted with Soul by{' '}
              <span className="italic gold-gradient-text">The Lay Lawn</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F9F4EB]/80 leading-relaxed">
              Born from Kolkata’s timeless love for unhurried feasts,{' '}
              <strong className="text-[#F5D77F] font-medium">The Aurum Dining</strong>{' '}
              pairs the open-air charm of The Lay Lawn with a kitchen that respects both
              ancestral slow-cooking and live-fire precision.
            </p>
            <p className="text-sm text-[#F9F4EB]/70 leading-relaxed">
              Every kasundi marinade, hand-folded dimsum, and 48-hour sourdough pizza is
              prepared fresh to order—whether you are dining with family tonight or hosting
              a landmark celebration.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.telHref}
                className="min-h-[44px] px-5 py-2.5 rounded-full gold-gradient-bg text-[#0D0B0A] text-xs font-bold tracking-wider uppercase inline-flex items-center gap-2 hover:brightness-110 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {CONTACT.phoneRaw}</span>
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#D4AF37]/45 text-[#F5D77F] text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 hover:bg-[#D4AF37]/15 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 55% Cooking Film Column (7 cols on 12-col grid) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#0D0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="aspect-video w-full relative">
                <video
                  key={activeReel}
                  src={activeReel === 'cooking' ? '/media/cooking.mp4' : '/media/plating.mp4'}
                  poster={
                    activeReel === 'cooking'
                      ? '/media/hero-ambience-2.png'
                      : '/media/chef-plating.jpg'
                  }
                  autoPlay
                  playsInline
                  loop
                  muted
                  className="w-full h-full object-cover"
                />

                {/* Subtle luxury vignette (no play/pause buttons) */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0D0B0A]/60 via-transparent to-[#0D0B0A]/20" />
              </div>

              {/* Film Switcher Bar */}
              <div className="px-4 sm:px-5 py-3.5 bg-[#0D0B0A] border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#F9F4EB]/80">
                  <Film className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-medium">
                    {activeReel === 'cooking' ? 'Live Kitchen Craft' : 'Artisanal Plating'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveReel('cooking')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                      activeReel === 'cooking'
                        ? 'gold-gradient-bg text-[#0D0B0A]'
                        : 'border border-[#D4AF37]/30 text-[#F9F4EB]/75 hover:text-[#F5D77F]'
                    }`}
                  >
                    Cooking Film
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReel('plating')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                      activeReel === 'plating'
                        ? 'gold-gradient-bg text-[#0D0B0A]'
                        : 'border border-[#D4AF37]/30 text-[#F9F4EB]/75 hover:text-[#F5D77F]'
                    }`}
                  >
                    Plating Reel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
