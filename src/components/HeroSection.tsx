import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowDown } from 'lucide-react';
import { AurumEmblem } from './AurumEmblem';
import { CONTACT, MARQUEE_ITEMS } from '../data/showcaseData';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#0D0B0A] overflow-hidden pt-20"
    >
      {/* Full-bleed Ambience Backdrop with Subtle Scale Settle */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/media/hero-ambience-1.png"
          alt="The Aurum Dining luxury interior with warm cane lanterns and velvet seating"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,11,10,0.78) 0%, rgba(13,11,10,0.56) 45%, rgba(13,11,10,0.92) 100%)',
          }}
        />
      </motion.div>

      {/* Center Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-4xl mx-auto py-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <AurumEmblem className="w-20 h-20 sm:w-24 sm:h-24 mb-5 drop-shadow-[0_0_24px_rgba(212,175,55,0.4)]" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#181412]/80 backdrop-blur-sm mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#F5D77F]">
              New Town Action Area II • Restaurant &amp; Bespoke Caterers
            </span>
          </div>

          <h1
            className="font-display font-semibold text-[#F9F4EB] leading-[1.12] tracking-tight"
            style={{ fontSize: 'clamp(2.15rem, 5.2vw, 4.35rem)' }}
          >
            An Experience in{' '}
            <span className="italic gold-gradient-text">Elegance &amp; Hospitality</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#F9F4EB]/80 leading-relaxed">
            Where Royal Bengali heritage, smoky Awadhi tandoor, artisanal Oriental wok, and
            wood-fired Continental gastronomy converge under the golden canopy of The Lay Lawn.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <a
              href="#full-menu"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full gold-gradient-bg text-[#0D0B0A] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:brightness-110 transition-all"
            >
              <span>Explore Royal Menu</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full border border-[#D4AF37]/55 bg-[#181412]/85 text-[#F5D77F] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 hover:bg-[#D4AF37]/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E07A2B]" />
              <span>WhatsApp Inquiry</span>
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
