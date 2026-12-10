import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/showcaseData';

export const ScrollProgressAndWhatsApp: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Aurum Dining on WhatsApp"
        className="fixed bottom-5 right-5 z-[60] min-w-[52px] min-h-[52px] px-4 rounded-full bg-[#181412]/95 border border-[#D4AF37]/60 text-[#F5D77F] shadow-[0_12px_32px_rgba(0,0,0,0.65)] inline-flex items-center gap-2 hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
      >
        <MessageCircle className="w-5 h-5 text-[#E07A2B]" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase">
          WhatsApp
        </span>
      </a>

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
