import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { OUTLETS, OutletInfo } from '../data/outletsData';

interface AmbienceCateringProps {
  onSelectOutlet: (slug: OutletInfo['slug']) => void;
}

export const AmbienceCatering: React.FC<AmbienceCateringProps> = ({ onSelectOutlet }) => {
  return (
    <section
      id="ambience"
      className="relative z-40 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#0D0B0A] text-[#F9F4EB] border-t border-[#D4AF37]/30 py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.55)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D4AF37] mb-2">
              Three Addresses • Ambience &amp; Bespoke Catering
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB]"
              style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
            >
              Our Outlets &amp; <span className="italic gold-gradient-text">Bespoke Catering</span>
            </h2>
          </div>
          <p className="text-sm text-[#F9F4EB]/70 max-w-md">
            Select any outlet below to explore its ambience, bespoke catering, special offer,
            guest favourites, and full written menu.
          </p>
        </div>

        {/* Desktop: 3 columns, Tablet: 2 columns, Mobile: 1 column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUTLETS.map((outlet, i) => (
            <motion.a
              key={outlet.slug}
              href={`/outlets/${outlet.slug}`}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                onSelectOutlet(outlet.slug);
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group aurum-card rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_18px_45px_rgba(0,0,0,0.5)] transition-transform duration-250 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D77F] will-change-transform"
            >
              <div>
                {/* 16:10 Top Outlet Photo with 1.04 Hover Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={outlet.cardImage}
                    alt={`${outlet.name} — ${outlet.area}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-250 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(13,11,10,0.12) 0%, rgba(24,20,18,0.88) 100%)',
                    }}
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0D0B0A]/80 border border-[#D4AF37]/40 text-[11px] font-semibold tracking-widest text-[#F5D77F]">
                    {outlet.index}
                  </span>
                </div>

                {/* 24px Inner Padding */}
                <div className="p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                    {outlet.tagline}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F9F4EB] mt-1.5">
                    {outlet.name}
                  </h3>
                  <p className="text-[15px] text-[#F5D77F]/90 mt-1">{outlet.area}</p>
                  <p className="mt-3 text-sm text-[#F9F4EB]/75 leading-relaxed">
                    {outlet.ambienceSummary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F5D77F]/80 truncate">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="truncate">{outlet.capacityLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider uppercase text-[#F5D77F] group-hover:text-[#D4AF37] shrink-0">
                  <span>Explore outlet</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
