import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AurumEmblem } from './AurumEmblem';

interface IntroRevealProps {
  onComplete?: () => void;
}

export const IntroReveal: React.FC<IntroRevealProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('aurum_intro_seen') !== '1';
  });
  const [burst, setBurst] = useState(false);

  const handleDismiss = () => {
    sessionStorage.setItem('aurum_intro_seen', '1');
    setVisible(false);
    onComplete?.();
  };

  useEffect(() => {
    if (!visible) return;
    if (shouldReduceMotion) {
      const quickTimer = window.setTimeout(handleDismiss, 350);
      return () => window.clearTimeout(quickTimer);
    }

    const burstTimer = window.setTimeout(() => setBurst(true), 1350);
    const endTimer = window.setTimeout(handleDismiss, 2150);

    return () => {
      window.clearTimeout(burstTimer);
      window.clearTimeout(endTimer);
    };
  }, [visible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aurum-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0B0A] overflow-hidden"
          role="dialog"
          aria-label="The Aurum Dining welcome reveal"
        >
          {/* Skip Intro Button (min 44x44 touch target) */}
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-5 right-5 z-30 min-h-[44px] min-w-[44px] px-4 py-2 rounded-full border border-[#D4AF37]/40 bg-[#181412]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
          >
            Skip Intro
          </button>

          {/* Gold Doorway Split Panels */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: burst ? 0 : 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 origin-left bg-[#0D0B0A] border-r border-[#D4AF37]/30 pointer-events-none"
          />
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: burst ? 0 : 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 origin-right bg-[#0D0B0A] border-l border-[#D4AF37]/30 pointer-events-none"
          />

          {/* Warm Radial Golden Light Burst */}
          <motion.div
            initial={{ scale: 0.25, opacity: 0 }}
            animate={
              burst
                ? { scale: 3.4, opacity: [0.2, 0.85, 0] }
                : { scale: 1, opacity: 0.25 }
            }
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="absolute w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(245,215,127,0.9) 0%, rgba(212,175,55,0.45) 40%, rgba(13,11,10,0) 75%)',
            }}
          />

          {/* Centered Emblem + Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: burst ? 0 : 1, scale: burst ? 1.08 : 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <AurumEmblem className="w-24 h-24 sm:w-28 sm:h-28 mb-5 drop-shadow-[0_0_24px_rgba(212,175,55,0.35)]" />
            <p className="text-[11px] sm:text-xs tracking-[0.38em] uppercase text-[#D4AF37] mb-2">
              New Town Action Area II • Kolkata
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-wider gold-gradient-text">
              THE AURUM DINING
            </h2>
            <p className="mt-1.5 text-xs tracking-[0.26em] uppercase text-[#F9F4EB]/70">
              by The Lay Lawn
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
