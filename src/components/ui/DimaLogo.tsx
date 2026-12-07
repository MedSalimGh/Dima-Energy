import React from 'react';

interface DimaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTag?: boolean;
}

export default function DimaLogo({ size = 'md', showTag = false }: DimaLogoProps) {
  const heightClass = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-12' : 'h-10';

  return (
    <span translate="no" className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 228 48"
        className={`${heightClass} w-auto`}
        fill="none"
        role="img"
        aria-label="DimaEnergy"
      >
        <defs>
          <linearGradient id="dimaChargeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B6F36B" />
            <stop offset="65%" stopColor="#78F0B0" />
            <stop offset="100%" stopColor="#B6F36B" />
          </linearGradient>
          <linearGradient id="dimaFillBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#101820" />
            <stop offset="100%" stopColor="#07111F" />
          </linearGradient>
        </defs>

        {/* Main Battery Capsule Housing */}
        <rect
          x="2"
          y="4"
          width="210"
          height="40"
          rx="10"
          fill="url(#dimaFillBg)"
          stroke="url(#dimaChargeGrad)"
          strokeWidth="2"
        />

        {/* Positive Battery Terminal Cap */}
        <path
          d="M214 15.5H219C221.761 15.5 224 17.7386 224 20.5V27.5C224 30.2614 221.761 32.5 219 32.5H214V15.5Z"
          fill="#B6F36B"
        />

        {/* Subtle Inner Charge Level Progress Track along bottom */}
        <rect x="10" y="36" width="194" height="3" rx="1.5" fill="#162231" />
        <rect
          x="10"
          y="36"
          width="156"
          height="3"
          rx="1.5"
          fill="url(#dimaChargeGrad)"
        />

        {/* Left Integrated Charging Cell + Bolt Emblem */}
        <rect
          x="10"
          y="10"
          width="24"
          height="22"
          rx="5"
          fill="#B6F36B"
          fillOpacity="0.16"
          stroke="#B6F36B"
          strokeWidth="1.4"
        />
        <path
          d="M23.5 13.5L17.5 21.5H22L20.5 28.5L26.5 20.5H22L23.5 13.5Z"
          fill="#B6F36B"
        />

        {/* Wordmark nested inside charging battery frame */}
        <text
          x="43"
          y="27.5"
          fill="#F5F7F4"
          fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          fontSize="19.5"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          Dima
          <tspan fill="#B6F36B">Energy</tspan>
        </text>

        {/* Charge Segmented Ticks on Right Inside Battery */}
        <rect x="172" y="13" width="6" height="16" rx="2" fill="#B6F36B" fillOpacity="0.9" />
        <rect x="182" y="13" width="6" height="16" rx="2" fill="#78F0B0" fillOpacity="0.85" />
        <rect x="192" y="13" width="6" height="16" rx="2" fill="#78F0B0" fillOpacity="0.3" />
      </svg>

      {showTag && (
        <span className="hidden rounded border border-mint/25 bg-slate px-2 py-0.5 font-mono text-[10px] font-medium text-mint sm:inline-block">
          BaaS
        </span>
      )}
    </span>
  );
}
