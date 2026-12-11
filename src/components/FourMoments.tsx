import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, ArrowRight } from 'lucide-react';
import { CULINARY_STAGES } from '../data/showcaseData';

export const FourMoments: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CULINARY_STAGES[activeIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CULINARY_STAGES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="four-moments"
      className="relative py-16 sm:py-24 bg-[#0D0B0A] border-t border-[#D4AF37]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D4AF37] mb-2">
              Culinary Storytelling • One Plate, Four Moments
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB]"
              style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
            >
              From Glowing Coal to{' '}
              <span className="italic gold-gradient-text">Royal Feast</span>
            </h2>
          </div>

          {/* 4-Stage Progress Bar Selectors */}
          <div className="grid grid-cols-4 gap-2 w-full md:w-80">
            {CULINARY_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Stage ${stage.step}: ${stage.label}`}
                  className="min-h-[44px] flex flex-col justify-center gap-1.5 text-left group"
                >
                  <span
                    className={`text-[10px] font-semibold tracking-widest uppercase transition-colors ${
                      active ? 'text-[#F5D77F]' : 'text-[#F9F4EB]/45 group-hover:text-[#F9F4EB]/75'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="h-1 w-full rounded-full bg-[#181412] overflow-hidden border border-[#D4AF37]/20">
                    <motion.div
                      className="h-full gold-gradient-bg"
                      initial={{ width: '0%' }}
                      animate={{ width: active ? '100%' : idx < activeIdx ? '100%' : '0%' }}
                      transition={{ duration: active ? 5 : 0.3, ease: 'linear' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Stage Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="aurum-card rounded-3xl p-6 sm:p-8"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C84B31]/20 border border-[#E07A2B]/40 text-[#F5D77F] text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
                  <Flame className="w-3.5 h-3.5 text-[#E07A2B]" />
                  <span>
                    {current.step} — {current.label}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F9F4EB] leading-snug">
                  {current.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#F9F4EB]/80 leading-relaxed">
                  {current.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#D4AF37]/20 flex items-center justify-between gap-4">
                  <span className="text-xs tracking-wider uppercase text-[#D4AF37]">
                    {current.accentNote}
                  </span>
                  <a
                    href={current.ctaHref}
                    className="min-h-[44px] px-5 py-2.5 rounded-full gold-gradient-bg text-[#0D0B0A] text-xs font-bold tracking-wider uppercase inline-flex items-center gap-2 hover:brightness-110 transition-all"
                  >
                    <span>{current.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Stage Quick Pills */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CULINARY_STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-left border text-xs transition-all ${
                    idx === activeIdx
                      ? 'border-[#D4AF37] bg-[#181412] text-[#F5D77F]'
                      : 'border-[#D4AF37]/20 bg-[#0D0B0A] text-[#F9F4EB]/60 hover:border-[#D4AF37]/45'
                  }`}
                >
                  <span className="block text-[10px] opacity-70">{stage.step}</span>
                  <span className="font-medium truncate block">{stage.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Visual Showcase with GPU Fire Aura & Levitating Whole Spices */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center py-6">
            {/* Lightweight GPU Fire Flame Radial Aura (no heavy CSS blur filter) */}
            <motion.div
              animate={{
                scale: [0.96, 1.07, 0.96],
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[92%] h-[92%] rounded-full pointer-events-none will-change-transform"
              style={{
                background:
                  'radial-gradient(circle, rgba(224,122,43,0.45) 0%, rgba(200,75,49,0.26) 42%, rgba(13,11,10,0) 70%)',
              }}
            />

            {/* Levitating Whole Spices (visible on mobile & PC, GPU transform only) */}
            <>
                {/* Star Anise */}
                <motion.div
                  animate={{ y: [-6, 8, -6], rotate: [0, 14, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex absolute top-2 left-2 sm:top-3 sm:left-5 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#181412]/95 border border-[#D4AF37]/45 items-center justify-center shadow-lg will-change-transform"
                  title="Star Anise"
                >
                  <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" fill="currentColor">
                    <path d="M16 2l2.6 8.2L27 8l-5.4 6.5L29 19l-8.4 1.2L22 29l-6-6-6 6 1.4-8.8L3 19l7.4-4.5L5 8l8.4 2.2z" />
                  </svg>
                </motion.div>

                {/* Cinnamon Quill */}
                <motion.div
                  animate={{ y: [7, -7, 7], rotate: [-8, 6, -8] }}
                  transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex absolute top-3 right-2 sm:top-6 sm:right-5 z-20 items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#181412]/95 border border-[#E07A2B]/50 text-[9px] sm:text-[10px] tracking-widest uppercase text-[#F5D77F] shadow-lg will-change-transform"
                >
                  <span className="w-2.5 h-1.5 rounded-sm bg-[#B8622A] inline-block" />
                  <span>Cinnamon</span>
                </motion.div>

                {/* Dry Red Chilli */}
                <motion.div
                  animate={{ y: [-8, 6, -8], x: [-3, 3, -3] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex absolute bottom-3 left-2 sm:bottom-6 sm:left-4 z-20 items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#2B0909]/95 border border-[#C84B31]/65 text-[9px] sm:text-[10px] tracking-widest uppercase text-[#F9F4EB] shadow-lg will-change-transform"
                >
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C84B31] inline-block" />
                  <span>Red Chilli</span>
                </motion.div>

                {/* Bay Leaf & Cardamom */}
                <motion.div
                  animate={{ y: [6, -8, 6], rotate: [4, -6, 4] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex absolute bottom-2 right-2 sm:bottom-5 sm:right-6 z-20 items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#181412]/95 border border-[#D4AF37]/45 text-[9px] sm:text-[10px] tracking-widest uppercase text-[#D4AF37] shadow-lg will-change-transform"
                >
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#7A9A4E] inline-block" />
                  <span>Cardamom &amp; Bay</span>
                </motion.div>
            </>

            {/* Framed Stage Visual (Video or Image) with Fire-Flame Transition Wipe */}
            <div className="relative w-full max-w-xl aspect-[4/3] rounded-3xl overflow-hidden border border-[#D4AF37]/35 shadow-[0_24px_60px_rgba(0,0,0,0.65)] bg-[#181412]">
              <AnimatePresence mode="wait">
                {current.video ? (
                  <motion.video
                    key={current.id}
                    src={current.video}
                    poster={current.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-full object-cover will-change-transform"
                  />
                ) : (
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-full object-cover will-change-transform"
                  />
                )}
              </AnimatePresence>

              {/* Golden-Amber Fire Flame Wipe on Stage Change */}
              <motion.div
                key={`wipe-${current.id}`}
                initial={{ y: '100%', opacity: 0.9 }}
                animate={{ y: '-110%', opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 pointer-events-none will-change-transform"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(200,75,49,0.75) 0%, rgba(224,122,43,0.65) 45%, rgba(245,215,127,0.45) 75%, rgba(13,11,10,0) 100%)',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(13,11,10,0) 60%, rgba(13,11,10,0.55) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F9F4EB]/90">
                <span className="font-semibold tracking-[0.16em] uppercase text-[#F5D77F]">
                  {current.step} • {current.label}
                </span>
                <span className="text-[#F9F4EB]/70">The Aurum Kitchen</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
