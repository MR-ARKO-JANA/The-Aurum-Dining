import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useAnimationFrame,
  useTransform,
  animate,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { PLATTER_DISHES } from '../data/showcaseData';

export const SignaturePlatter: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = PLATTER_DISHES.length;
  const stepAngle = 360 / count;
  const activeDish = PLATTER_DISHES[activeIndex];

  // Smooth 60fps continuous spin MotionValue (in degrees)
  const orbitDeg = useMotionValue(0);
  const counterOrbitDeg = useTransform(orbitDeg, (v: number) => -v);

  // Continuously spin the platter unless user is hovering/dragging
  useAnimationFrame((_: number, delta: number) => {
    if (isInteracting) return;
    const next = orbitDeg.get() + (delta / 1000) * 10; // 10 deg/sec smooth luxury spin
    orbitDeg.set(next);
  });

  const spinToDelta = (deltaDeg: number) => {
    const target = orbitDeg.get() + deltaDeg;
    animate(orbitDeg, target, {
      type: 'spring',
      stiffness: 95,
      damping: 18,
    });
  };

  const goTo = (dir: 1 | -1) => {
    setActiveIndex((prev) => (prev + dir + count) % count);
    spinToDelta(-dir * stepAngle);
  };

  const selectIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    let diff = targetIdx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setActiveIndex(targetIdx);
    spinToDelta(-diff * stepAngle);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsInteracting(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsInteracting(false);
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 35) {
      goTo(delta < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="signature-platter"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 62%, #2B0909 0%, #190909 42%, #0D0B0A 88%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Metadata & Active Dish Details */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#D4AF37] mb-3">
              <span>{String(activeIndex + 1).padStart(2, '0')} / 08</span>
              <span className="w-8 h-px bg-[#D4AF37]/50" />
              <span>Aurum Signature Platter</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h2
                  className="font-display font-semibold text-[#F9F4EB] leading-tight"
                  style={{ fontSize: 'clamp(1.85rem, 4vw, 3.25rem)' }}
                >
                  {activeDish.name}
                </h2>
                <p className="text-sm text-[#F5D77F]/85 mt-1 font-medium tracking-wide">
                  {activeDish.subtitle} • {activeDish.cuisine}
                </p>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase border ${
                      activeDish.dietary === 'Veg'
                        ? 'border-emerald-400/50 text-emerald-300 bg-emerald-950/40'
                        : 'border-[#C84B31]/60 text-[#F5D77F] bg-[#C84B31]/20'
                    }`}
                  >
                    {activeDish.dietary}
                  </span>
                  {activeDish.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11px] font-medium tracking-wider uppercase border border-[#D4AF37]/30 bg-[#181412]/80 text-[#F9F4EB]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#F9F4EB]/75 leading-relaxed">
                  {activeDish.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Price & Controls */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="aurum-card rounded-2xl px-5 py-3">
              <span className="block text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">
                Platter Highlight
              </span>
              <span className="font-sans text-2xl sm:text-3xl font-bold tabular-nums gold-gradient-text leading-none">
                ₹{activeDish.price}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(-1)}
                aria-label="Previous signature dish"
                className="min-w-[48px] min-h-[48px] rounded-full border border-[#D4AF37]/50 bg-[#181412] text-[#F5D77F] inline-flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                aria-label="Next signature dish"
                className="min-w-[48px] min-h-[48px] rounded-full border border-[#D4AF37]/50 bg-[#181412] text-[#F5D77F] inline-flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Spinning Circular Platter */}
        <div
          className="relative flex flex-col items-center justify-center pt-4 pb-10 sm:pb-12 select-none touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
        >
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#D4AF37]/80 mb-10 sm:mb-12 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Drag, Swipe or Tap Any Dish on the Platter</span>
          </p>

          <div className="relative w-full flex items-center justify-center">
            {/* Left Side Floating Food Animations (Desktop) */}
            <div className="hidden lg:flex flex-col justify-between items-start absolute left-2 xl:left-6 inset-y-4 w-48 xl:w-56 pointer-events-none z-10">
              <motion.div
                animate={{ y: [-10, 10, -10], rotate: [-2.5, 2.5, -2.5] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                className="aurum-card rounded-2xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.6)] will-change-transform"
              >
                <div className="w-36 xl:w-44 aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src="/media/dishes/dish-awadhi-kebab.jpg"
                    alt="Awadhi Tandoor Kebabs"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5D77F]">
                  Awadhi Bhatti
                </p>
              </motion.div>

              <motion.div
                animate={{ x: [-5, 7, -5] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="ml-6 px-3.5 py-2 rounded-full bg-[#181412]/90 border border-[#D4AF37]/40 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4AF37] shadow-lg will-change-transform"
              >
                ✦ Charcoal &amp; Saffron
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10], rotate: [2.5, -2.5, 2.5] }}
                transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut' }}
                className="ml-4 aurum-card rounded-2xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.6)] will-change-transform"
              >
                <div className="w-36 xl:w-44 aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src="/media/dishes/dish-biryani.jpg"
                    alt="Lucknowi Saffron Biryani"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5D77F]">
                  Royal Biryani
                </p>
              </motion.div>
            </div>

            {/* Right Side Floating Food Animations (Desktop) */}
            <div className="hidden lg:flex flex-col justify-between items-end absolute right-2 xl:right-6 inset-y-4 w-48 xl:w-56 pointer-events-none z-10">
              <motion.div
                animate={{ y: [9, -11, 9], rotate: [2.5, -2.5, 2.5] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mr-4 aurum-card rounded-2xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.6)] will-change-transform"
              >
                <div className="w-36 xl:w-44 aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src="/media/dishes/dish-pizza-gourmet.jpg"
                    alt="Thin Crusted Gourmet Pizza"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5D77F] text-right">
                  Thin-Crust Pizza
                </p>
              </motion.div>

              <motion.div
                animate={{ x: [5, -7, 5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="mr-6 px-3.5 py-2 rounded-full bg-[#2B0909]/90 border border-[#E07A2B]/45 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5D77F] shadow-lg will-change-transform"
              >
                ✦ Coastal Kasundi
              </motion.div>

              <motion.div
                animate={{ y: [-11, 9, -11], rotate: [-2.5, 2.5, -2.5] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="aurum-card rounded-2xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.6)] will-change-transform"
              >
                <div className="w-36 xl:w-44 aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src="/media/dishes/dish-indian-curry-nv.jpg"
                    alt="Slow-Cooked Royal Curries"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5D77F] text-right">
                  Royal Curries
                </p>
              </motion.div>
            </div>

          <div className="relative w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] md:w-[540px] md:h-[540px] flex items-center justify-center">
            {/* Curved Rotating Brand Ring Text (spread cleanly outside the 8 dishes) */}
            <svg
              viewBox="0 0 640 640"
              className="absolute -inset-6 sm:-inset-8 md:-inset-10 w-[calc(100%+3rem)] h-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] sm:h-[calc(100%+4rem)] md:w-[calc(100%+5rem)] md:h-[calc(100%+5rem)] animate-spin-slow pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="platterTextCircle"
                  d="M 320, 320 m -292, 0 a 292,292 0 1,1 584,0 a 292,292 0 1,1 -584,0"
                />
              </defs>
              <circle
                cx="320"
                cy="320"
                r="212"
                fill="none"
                stroke="rgba(212,175,55,0.28)"
                strokeWidth="1"
              />
              <circle
                cx="320"
                cy="320"
                r="268"
                fill="none"
                stroke="rgba(212,175,55,0.2)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <text
                fill="#F5D77F"
                fontSize="15"
                fontWeight="600"
                letterSpacing="5.8"
                opacity="0.92"
              >
                <textPath href="#platterTextCircle">
                  THE AURUM DINING • BY THE LAY LAWN • NEW TOWN ACTION AREA II • KOLKATA •
                </textPath>
              </text>
            </svg>

            {/* Center Gold Platter Disc */}
            <div className="relative w-[148px] h-[148px] sm:w-[205px] sm:h-[205px] md:w-[240px] md:h-[240px] rounded-full border-2 border-[#D4AF37]/65 bg-[#181412] p-2 shadow-[0_0_60px_rgba(212,175,55,0.25)] z-10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeDish.id}
                  src={activeDish.image}
                  alt={activeDish.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover rounded-full"
                />
              </AnimatePresence>
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#F5D77F]/35 pointer-events-none" />
            </div>

            {/* Continuously Spinning Orbit of 8 Dishes */}
            <motion.div
              style={{ rotate: orbitDeg }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragStart={() => setIsInteracting(true)}
              onDragEnd={(_: unknown, info: { offset: { x: number } }) => {
                setIsInteracting(false);
                if (info.offset.x > 40) goTo(-1);
                else if (info.offset.x < -40) goTo(1);
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing will-change-transform"
            >
              {PLATTER_DISHES.map((dish, idx) => {
                const angleRad = ((idx * stepAngle - 90) * Math.PI) / 180;
                const radiusPct = 34;
                const leftPct = 50 + radiusPct * Math.cos(angleRad);
                const topPct = 50 + radiusPct * Math.sin(angleRad);
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={dish.id}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute"
                  >
                    <motion.button
                      type="button"
                      onClick={() => selectIndex(idx)}
                      aria-label={`Select ${dish.name}`}
                      style={{ rotate: counterOrbitDeg }}
                      className={`w-14 h-14 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-full p-0.5 transition-transform duration-300 ${
                        isActive
                          ? 'scale-110 ring-2 ring-[#F5D77F] shadow-[0_0_24px_rgba(245,215,127,0.55)] z-20'
                          : 'opacity-85 hover:opacity-100 ring-1 ring-[#D4AF37]/45'
                      }`}
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
