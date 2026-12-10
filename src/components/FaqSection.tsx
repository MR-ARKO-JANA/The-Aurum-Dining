import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/showcaseData';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative z-[45] -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#F9F4EB] text-[#181412] py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.4)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9E7B1E] mb-2">
            Guest Information
          </p>
          <h2
            className="font-display font-semibold text-[#0D0B0A]"
            style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.85rem)' }}
          >
            Frequently Asked <span className="italic text-[#9E7B1E]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white border border-[#D4AF37]/35 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0D0B0A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9E7B1E] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 text-sm text-[#181412]/80 leading-relaxed border-t border-[#D4AF37]/15 pt-3">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
