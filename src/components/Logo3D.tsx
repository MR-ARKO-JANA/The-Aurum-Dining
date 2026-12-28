import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Logo3DProps {
  src?: string;
  alt?: string;
  sizeClass?: string;
  interactive?: boolean;
  className?: string;
}

export const Logo3D: React.FC<Logo3DProps> = ({
  src = '/media/landinglogo.jpg',
  alt = 'The Lay Lawn',
  sizeClass = 'w-28 h-28 sm:w-36 sm:h-36',
  interactive = true,
  className = '',
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 18,
      rotateY: x * 18,
    });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className={`relative inline-block ${sizeClass} ${className}`}
      style={{ perspective: '900px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="relative w-full h-full rounded-full preserve-3d will-change-transform"
      >
        {/* 3D Extruded Gold Coin Thickness Rim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full translate-y-[4px] bg-gradient-to-b from-[#9E7B1E] via-[#6E520F] to-[#2B1F06] shadow-[0_16px_36px_rgba(0,0,0,0.8),0_4px_18px_rgba(212,175,55,0.35)]"
        />

        {/* Front Metallic Bezel + Logo */}
        <div
          className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#F5D77F]/85 bg-[#0D0B0A]"
          style={{
            boxShadow:
              'inset 0 3px 8px rgba(255,244,196,0.55), inset 0 -5px 10px rgba(0,0,0,0.85)',
          }}
        >
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover rounded-full contrast-[1.06] saturate-[1.08]"
          />

          {/* Top-left glossy specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 28% 22%, rgba(255,248,220,0.28) 0%, rgba(255,248,220,0) 52%)',
            }}
          />

          {/* Subtle Animated Metallic Light Sweep */}
          {interactive && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-130%', '160%'] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 will-change-transform"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,245,205,0.32) 50%, transparent 100%)',
              }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
};
