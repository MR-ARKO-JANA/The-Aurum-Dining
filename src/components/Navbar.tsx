import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT } from '../data/showcaseData';
import { Logo3D } from './Logo3D';

const NAV_LINKS = [
  { label: 'Signature Platter', href: '#signature-platter' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Outlets', href: '#ambience' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0B0A]/85 backdrop-blur-md border-b border-[#D4AF37]/25 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
            : 'bg-gradient-to-b from-[#0D0B0A]/85 via-[#0D0B0A]/45 to-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 min-h-[48px] group min-w-0 flex-1 lg:flex-initial"
          >
            <Logo3D
              sizeClass="w-10 h-10 sm:w-14 sm:h-14 shrink-0"
              interactive={false}
              className="transition-transform duration-300 group-hover:scale-105"
              alt="The Lay Lawn"
            />
            <div className="leading-tight min-w-0">
              <span className="block font-display text-base sm:text-lg font-semibold tracking-[0.12em] sm:tracking-[0.14em] gold-gradient-text truncate">
                THE LAY LAWN
              </span>
              <span className="block text-[9.5px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.14em] uppercase text-[#F9F4EB]/75 leading-snug">
                Served by BIMRAT STORY HOSPITALITY PVT LTD
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium tracking-[0.12em] uppercase text-[#F9F4EB]/85 hover:text-[#F5D77F] transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Call CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={CONTACT.telHref}
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[#D4AF37]/50 bg-[#181412]/90 text-xs font-semibold tracking-wider text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {CONTACT.phoneRaw}</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[#D4AF37]/40 bg-[#181412]/80 text-[#F5D77F] hover:bg-[#D4AF37]/20 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] lg:hidden bg-black/75 backdrop-blur-sm flex justify-end"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="w-[84%] max-w-sm h-full bg-[#0D0B0A] border-l border-[#D4AF37]/30 p-6 flex flex-col justify-between overflow-y-auto"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#D4AF37]/20">
                  <div className="flex items-center gap-3">
                    <img
                      src="/media/landinglogo.jpg"
                      alt="The Lay Lawn"
                      className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]/70"
                    />
                    <div>
                      <p className="font-display text-base font-semibold tracking-wider gold-gradient-text">
                        THE LAY LAWN
                      </p>
                      <p className="text-[9px] tracking-[0.14em] uppercase text-[#F9F4EB]/65">
                        Served by BIMRAT STORY HOSPITALITY PVT LTD
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#F5D77F]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="min-h-[44px] flex items-center px-3 rounded-xl text-sm font-medium tracking-[0.1em] uppercase text-[#F9F4EB]/90 hover:bg-[#181412] hover:text-[#F5D77F] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#D4AF37]/20 space-y-3">
                <a
                  href={CONTACT.telHref}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full gold-gradient-bg text-[#0D0B0A] text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call: {CONTACT.phoneRaw}
                </a>
                <a
                  href={CONTACT.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 text-[#F5D77F] text-xs font-medium tracking-wider uppercase"
                >
                  <MapPin className="w-4 h-4" />
                  New Town Action Area II
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
