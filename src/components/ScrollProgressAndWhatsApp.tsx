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
