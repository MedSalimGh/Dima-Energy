import React from 'react';

export default function DimaBotAvatar({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Energy Cell Antenna */}
      <line x1="24" y1="4" x2="24" y2="10" stroke="#78F0B0" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="4" r="2.5" fill="#B6F36B" />

      {/* Hex-Battery Bot Chassis */}
      <rect
        x="7"
        y="10"
        width="34"
        height="30"
        rx="9"
        fill="#07111F"
        stroke="#B6F36B"
        strokeWidth="2.2"
      />

      {/* Side Battery Terminal Ears */}
      <rect x="3" y="20" width="4" height="10" rx="2" fill="#78F0B0" />
      <rect x="41" y="20" width="4" height="10" rx="2" fill="#78F0B0" />

      {/* Visor Screen */}
      <rect x="12" y="16" width="24" height="14" rx="5" fill="#101820" stroke="#78F0B0" strokeOpacity="0.45" />

      {/* Glowing Eyes */}
      <circle cx="18.5" cy="23" r="2.3" fill="#B6F36B" />
      <circle cx="29.5" cy="23" r="2.3" fill="#78F0B0" />

      {/* Mini Lightning Charge Smile / Indicator */}
      <path
        d="M24.5 32.5L21.5 36.2H24.2L23.2 39.2L26.5 35.3H23.8L24.5 32.5Z"
        fill="#B6F36B"
      />
    </svg>
  );
}
