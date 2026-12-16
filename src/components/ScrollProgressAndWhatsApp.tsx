import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressAndWhatsApp: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Floating "Developed by DEGE Serve" Badge (Bottom-Right Corner) */}
      <div
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-[65] flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D0B0A]/90 backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_8px_24px_rgba(0,0,0,0.45)] select-none"
        aria-label="Developed by DEGE Serve"
      >
        {/* DEGE Serve / DigiServ Ribbon D Emblem */}
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/95 p-1 shrink-0 shadow-sm">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="degeGrad"
                x1="18"
                y1="10"
                x2="54"
                y2="54"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#7B3FE4" />
                <stop offset="55%" stopColor="#D9468F" />
                <stop offset="100%" stopColor="#FF5252" />
              </linearGradient>
            </defs>
            {/* Left vertical stem */}
            <rect x="12" y="10" width="11" height="44" rx="2.5" fill="#0E0C2E" />
            {/* Curved ribbon D */}
            <path
              d="M14 10H32C45.255 10 54 19.402 54 32C54 44.598 45.255 54 32 54H27V42.5H31.5C38.404 42.5 42.8 38.023 42.8 32C42.8 25.977 38.404 21.5 31.5 21.5H19.5L14 10Z"
              fill="url(#degeGrad)"
            />
            {/* Pixel accents */}
            <rect x="19" y="45.5" width="5" height="5" rx="1.2" fill="#FF5252" />
            <rect x="24.5" y="40.5" width="4" height="4" rx="1" fill="#F0527A" />
          </svg>
        </span>

        <div className="flex items-center gap-1.5 text-[11px] leading-none">
          <span className="text-[#F9F4EB]/70 font-normal">Developed by</span>
          <span className="font-semibold tracking-wide text-[#F5D77F]">
            DEGE Serve
          </span>
        </div>
      </div>

      {/* Bottom Gold Scroll-Progress Bar */}
      <div
        className="fixed bottom-0 inset-x-0 h-1 bg-[#181412]/90 z-[60] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left gold-gradient-bg"
        />
      </div>
    </>
  );
};
