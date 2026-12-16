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
      {/* Floating "Developed by DEGE Serve" Badge with Subtle Bottom Glow */}
      <div
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-[65] group select-none"
        aria-label="Developed by DEGE Serve"
      >
        {/* Soft understated bottom-edge underglow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 inset-x-3 h-3 rounded-full opacity-75 blur-[6px] transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(90deg, rgba(123,63,228,0.45) 0%, rgba(212,175,55,0.65) 50%, rgba(255,82,82,0.45) 100%)',
          }}
        />

        <div className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D0B0A]/92 backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_6px_20px_rgba(0,0,0,0.5),0_2px_10px_rgba(212,175,55,0.18)] overflow-hidden">
          {/* Delicate bottom rim highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-4 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(245,215,127,0.85) 50%, transparent 100%)',
            }}
          />

          {/* DEGE Serve / DigiServ Ribbon D Emblem */}
          <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/95 p-1 shrink-0 shadow-sm">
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
              <rect x="12" y="10" width="11" height="44" rx="2.5" fill="#0E0C2E" />
              <path
                d="M14 10H32C45.255 10 54 19.402 54 32C54 44.598 45.255 54 32 54H27V42.5H31.5C38.404 42.5 42.8 38.023 42.8 32C42.8 25.977 38.404 21.5 31.5 21.5H19.5L14 10Z"
                fill="url(#degeGrad)"
              />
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
