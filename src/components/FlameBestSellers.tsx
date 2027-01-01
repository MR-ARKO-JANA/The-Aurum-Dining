import React, { useState } from 'react';
import { RotateCw, Flame } from 'lucide-react';
import { FLAME_BEST_SELLERS, FlameBestSeller } from '../data/showcaseData';

const FlipDishCard: React.FC<{ dish: FlameBestSeller }> = ({ dish }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1200 h-[360px] sm:h-[380px]">
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        aria-label={`${dish.name}, tap to ${flipped ? 'show photo' : 'view chef notes and price'}`}
        className="relative w-full h-full text-left preserve-3d transition-transform duration-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D77F] rounded-3xl will-change-transform"
        style={{
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden aurum-card shadow-[0_18px_45px_rgba(0,0,0,0.55)] flex flex-col">
          <div className="relative h-[68%] w-full overflow-hidden">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(13,11,10,0.05) 35%, rgba(24,20,18,0.95) 100%)',
              }}
            />

            {/* Lightweight GPU Rising Steam Effect (radial gradient, zero blur filter) */}
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-6 pointer-events-none">
              <span
                className="w-8 h-14 rounded-full animate-steam-1 will-change-transform"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)',
                }}
              />
              <span
                className="w-10 h-16 rounded-full animate-steam-2 will-change-transform"
                style={{
                  background:
                    'radial-gradient(circle, rgba(245,215,127,0.22) 0%, rgba(245,215,127,0) 70%)',
                }}
              />
              <span
                className="w-8 h-14 rounded-full animate-steam-3 will-change-transform"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)',
                }}
              />
            </div>

            <span
              className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border backdrop-blur-sm ${
                dish.dietary === 'Veg'
                  ? 'border-emerald-400/60 bg-emerald-950/75 text-emerald-300'
                  : 'border-[#C84B31]/70 bg-[#2B0909]/80 text-[#F5D77F]'
              }`}
            >
              {dish.dietary}
            </span>

            <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0D0B0A]/75 border border-[#D4AF37]/35 text-[10px] tracking-wider uppercase text-[#F5D77F]">
              <RotateCw className="w-3 h-3" />
              <span>Flip</span>
            </span>
          </div>

          <div className="flex-1 p-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F9F4EB] leading-snug">
                {dish.name}
              </h3>
              <p className="text-xs text-[#F9F4EB]/65 mt-0.5">{dish.subtitle}</p>
            </div>
            <span className="font-sans text-xl font-bold tabular-nums gold-gradient-text shrink-0 leading-none">
              ₹{dish.price}
            </span>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl aurum-card p-6 flex flex-col justify-between shadow-[0_18px_45px_rgba(0,0,0,0.65)] bg-gradient-to-br from-[#181412] via-[#1D1512] to-[#0D0B0A]">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D4AF37]/20">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E07A2B]">
                <Flame className="w-3.5 h-3.5" />
                <span>Chef’s Flame Note</span>
              </span>
              <span className="font-sans text-xs font-semibold tabular-nums text-[#F5D77F]">₹{dish.price}</span>
            </div>

            <h3 className="font-display text-xl font-semibold text-[#F9F4EB] mt-4">
              {dish.name}
            </h3>
            <p className="mt-3 text-sm text-[#F9F4EB]/80 leading-relaxed">
              {dish.chefNote}
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] mb-2">
              Key Ingredients
            </p>
            <div className="flex flex-wrap gap-1.5">
              {dish.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="px-2.5 py-1 rounded-full text-[11px] bg-[#0D0B0A] border border-[#D4AF37]/30 text-[#F9F4EB]/85"
                >
                  {ing}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-[#D4AF37]/80 flex items-center gap-1.5">
              <RotateCw className="w-3 h-3" />
              <span>Tap card to return to photo</span>
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};

export const FlameBestSellers: React.FC = () => {
  return (
    <section
      id="best-sellers"
      className="relative py-16 sm:py-24 bg-[#0D0B0A] border-t border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#E07A2B] mb-2">
              Charcoal, Clay Oven &amp; Wok
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB]"
              style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
            >
              Straight Off The <span className="italic gold-gradient-text">Flame</span>
            </h2>
          </div>
          <p className="text-sm text-[#F9F4EB]/70 max-w-md">
            Tap or click any dish card to flip for chef tasting notes, key ingredients, and INR pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FLAME_BEST_SELLERS.map((dish) => (
            <FlipDishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
};
