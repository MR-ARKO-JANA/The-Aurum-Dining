import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Phone, ArrowDown } from 'lucide-react';
import { CONTACT, MARQUEE_ITEMS } from '../data/showcaseData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#0D0B0A] overflow-hidden pt-20"
    >
      {/* Full-bleed Ambience Backdrop with Crisp Contrast & Subtle Scale Settle */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/media/landingpic.png"
          alt="The Lay Lawn fine dining restaurant interior in New Town Action Area II, Kolkata"
          fetchPriority="high"
          className="w-full h-full object-cover object-center contrast-[1.07] saturate-[1.08] brightness-[1.04]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,11,10,0.48) 0%, rgba(13,11,10,0.34) 45%, rgba(13,11,10,0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(13,11,10,0.52) 0%, rgba(13,11,10,0) 68%)',
          }}
        />
      </motion.div>

      {/* Center Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-4xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <img
            src="/media/landinglogo.png"
            alt="The Lay Lawn"
            className="w-28 h-28 sm:w-36 sm:h-36 mb-6 rounded-full object-cover border-2 border-[#D4AF37]/80 drop-shadow-[0_0_30px_rgba(212,175,55,0.45)]"
          />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/45 bg-[#181412]/80 backdrop-blur-sm mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#F5D77F]">
              Where Every Bite Becomes a Beautiful Memory
            </span>
          </div>

          <h1
            className="font-display font-semibold text-[#F9F4EB] leading-[1.12] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
            style={{ fontSize: 'clamp(2.15rem, 5.2vw, 4.35rem)' }}
          >
            Good Food. Great Ambience.{' '}
            <span className="italic gold-gradient-text block sm:inline">Great Memories.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#F9F4EB]/90 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            Enjoy delicious food, refreshing ambience, and warm hospitality. Every visit
            brings great taste and unforgettable moments.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <a
              href="#ambience"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full gold-gradient-bg text-[#0D0B0A] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:brightness-110 transition-all"
            >
              <span>Explore Our Outlets</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.telHref}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full border border-[#D4AF37]/55 bg-[#181412]/85 text-[#F5D77F] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 hover:bg-[#D4AF37]/15 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E07A2B]" />
              <span>Call: {CONTACT.phoneRaw}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gold Marquee Strip */}
      <div className="relative z-10 w-full gold-gradient-bg text-[#0D0B0A] py-2.5 border-y border-[#F5D77F]/60 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="inline-flex items-center text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase whitespace-nowrap px-4"
            >
              <span>{text}</span>
              <span className="ml-8 text-[#0D0B0A]/60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
