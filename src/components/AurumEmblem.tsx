import React from 'react';

interface AurumEmblemProps {
  className?: string;
}

export const AurumEmblem: React.FC<AurumEmblemProps> = ({ className = 'w-12 h-12' }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Aurum Dining Emblem"
    >
      <defs>
        <linearGradient id="aurumGold" x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D77F" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E7B1E" />
        </linearGradient>
      </defs>
      {/* Outer Ornamental Ring */}
      <circle cx="60" cy="60" r="54" stroke="url(#aurumGold)" strokeWidth="1.75" />
      <circle cx="60" cy="60" r="47" stroke="url(#aurumGold)" strokeWidth="0.75" strokeDasharray="3 4" />
      {/* Crown / Lotus Crest */}
      <path
        d="M44 33C49 27 55 24 60 22C65 24 71 27 76 33C70 33 65 30 60 27C55 30 50 33 44 33Z"
        fill="url(#aurumGold)"
      />
      <circle cx="60" cy="18" r="2.2" fill="#F5D77F" />
      {/* Monogram A */}
      <path
        d="M60 36L40 82H47.5L52.2 70.5H67.8L72.5 82H80L60 36ZM54.6 64.5L60 50.5L65.4 64.5H54.6Z"
        fill="url(#aurumGold)"
      />
      {/* Subtle Horizontal Flourish */}
      <path d="M32 90H88" stroke="url(#aurumGold)" strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="60" cy="90" r="2" fill="#F5D77F" />
    </svg>
  );
};
