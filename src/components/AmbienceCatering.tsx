import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { AMBIENCE_PANELS, CONTACT } from '../data/showcaseData';

export const AmbienceCatering: React.FC = () => {
  return (
    <section
      id="ambience"
      className="relative z-40 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#0D0B0A] text-[#F9F4EB] border-t border-[#D4AF37]/30 py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.55)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D4AF37] mb-2">
              Spaces &amp; Celebrations
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB]"
              style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
            >
              Ambience &amp; <span className="italic gold-gradient-text">Bespoke Catering</span>
            </h2>
          </div>
          <p className="text-sm text-[#F9F4EB]/70 max-w-md">
            Three signature hospitality experiences under one roof in New Town Action Area II, Kolkata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {AMBIENCE_PANELS.map((panel, i) => (
            <motion.article
              key={panel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group aurum-card rounded-3xl overflow-hidden flex flex-col justify-between shadow-[0_18px_45px_rgba(0,0,0,0.5)] will-change-transform"
            >
              <div>
                <div className="relative h-60 sm:h-64 overflow-hidden">
                  <img
                    src={panel.image}
                    alt={panel.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(13,11,10,0.12) 0%, rgba(24,20,18,0.92) 100%)',
                    }}
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0D0B0A]/80 border border-[#D4AF37]/40 text-[11px] font-semibold tracking-widest text-[#F5D77F]">
                    {panel.index}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                    {panel.subtitle}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F9F4EB] mt-1.5">
                    {panel.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#F9F4EB]/75 leading-relaxed">
                    {panel.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F5D77F]/85">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{panel.capacity}</span>
                </span>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Inquire about ${panel.title}`}
                  className="min-w-[44px] min-h-[44px] rounded-full border border-[#D4AF37]/40 inline-flex items-center justify-center text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
