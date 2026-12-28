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

        <div className="pt-6 text-xs text-[#F9F4EB]/55">
          <p>© {new Date().getFullYear()} The Lay Lawn. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
