import React from 'react';
import { Logo3D } from './Logo3D';

export const LuxuryFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative z-50 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#0D0B0A] text-[#F9F4EB] border-t border-[#D4AF37]/30 pt-14 pb-20 sm:pb-14"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center space-y-4 pb-10 border-b border-[#D4AF37]/20">
          <Logo3D
            sizeClass="w-16 h-16 sm:w-20 sm:h-20"
            alt="The Lay Lawn"
          />
          <div>
            <h2 className="font-display text-2xl font-semibold gold-gradient-text tracking-wide">
              THE LAY LAWN
            </h2>
            <p className="text-xs tracking-[0.18em] uppercase text-[#F9F4EB]/70 mt-0.5">
              Served by BIMRAT STORY HOSPITALITY PVT LTD
            </p>
          </div>
          <p className="text-sm text-[#F9F4EB]/75 leading-relaxed max-w-lg">
            Good Food. Great Ambience. Great Memories. Enjoy delicious food, refreshing
            ambience, and warm hospitality.
          </p>
        </div>

        <div className="pt-6 flex flex-col items-center gap-3 text-xs text-[#F9F4EB]/55">
          <p>© {new Date().getFullYear()} The Lay Lawn. All rights reserved.</p>

          {/* "Developed by DigiServ" Badge with Subtle Bottom Glow */}
          <div
            className="relative inline-flex group select-none"
            aria-label="Developed by DigiServ"
          >
            {/* Soft understated bottom-edge underglow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 inset-x-2.5 h-2.5 rounded-full opacity-75 blur-[5px] transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'linear-gradient(90deg, rgba(123,63,228,0.45) 0%, rgba(212,175,55,0.65) 50%, rgba(255,82,82,0.45) 100%)',
              }}
            />

            <div className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D0B0A]/92 backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_4px_16px_rgba(0,0,0,0.5),0_2px_8px_rgba(212,175,55,0.18)] overflow-hidden">
              {/* Delicate bottom rim highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-3 h-[1px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(245,215,127,0.85) 50%, transparent 100%)',
                }}
              />

              {/* DEGE Serve / DigiServ Ribbon D Emblem */}
              <span className="flex items-center justify-center w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-white/95 p-[3px] shrink-0 shadow-sm">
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

              <div className="flex items-center gap-1 text-[10px] leading-none">
                <span className="text-[#F9F4EB]/70 font-normal">Developed by</span>
                <span className="font-semibold tracking-wide text-[#F5D77F]">
                  DigiServ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
