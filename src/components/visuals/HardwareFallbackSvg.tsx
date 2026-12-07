import React from 'react';

export default function HardwareFallbackSvg() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#091423] p-6">
      <svg
        viewBox="0 0 380 460"
        className="h-full max-h-[430px] w-full"
        fill="none"
        role="img"
        aria-label="Illustrative architectural diagram of DimaEnergy wall-mounted hybrid inverter and LiFePO4 battery cabinet"
      >
        {/* Wall Backplate */}
        <rect x="60" y="18" width="260" height="424" rx="16" fill="#07111F" stroke="#1E293B" strokeWidth="1.5" />
        {/* Main Chassis */}
        <rect x="74" y="30" width="232" height="400" rx="12" fill="#101820" stroke="#334155" strokeWidth="1.5" />
        {/* Top Heatsink Fins */}
        {Array.from({ length: 11 }).map((_, idx) => (
          <rect key={idx} x={98 + idx * 17} y="38" width="6" height="22" rx="1" fill="#334155" />
        ))}
        {/* 01 Inverter Core */}
        <rect x="92" y="72" width="196" height="108" rx="8" fill="#162231" stroke="#B6F36B" strokeOpacity="0.6" />
        <rect x="118" y="92" width="144" height="6" rx="3" fill="#B6F36B" />
        <circle cx="145" cy="134" r="14" stroke="#D97706" strokeWidth="4" />
        <circle cx="190" cy="134" r="14" stroke="#D97706" strokeWidth="4" />
        <circle cx="235" cy="134" r="14" stroke="#D97706" strokeWidth="4" />
        {/* 02 LiFePO4 Stack */}
        {[198, 248, 298, 348].map((y, idx) => (
          <g key={idx}>
            <rect x="92" y={y} width="196" height="40" rx="6" fill="#111C28" stroke="#78F0B0" strokeOpacity="0.45" />
            <rect x="108" y={y + 16} width="46" height="6" rx="2" fill="#475569" />
            <rect x="210" y={y + 16} width="58" height="5" rx="2.5" fill="#78F0B0" />
          </g>
        ))}
        {/* Hotspots 01 - 05 */}
        <circle cx="190" cy="108" r="12" fill="#B6F36B" />
        <text x="190" y="112" fill="#07111F" fontSize="10" fontFamily="monospace" fontWeight="700" textAnchor="middle">01</text>
        <circle cx="190" cy="276" r="12" fill="#78F0B0" />
        <text x="190" y="280" fill="#07111F" fontSize="10" fontFamily="monospace" fontWeight="700" textAnchor="middle">02</text>
        <circle cx="76" cy="150" r="12" fill="#B6F36B" />
        <text x="76" y="154" fill="#07111F" fontSize="10" fontFamily="monospace" fontWeight="700" textAnchor="middle">03</text>
        <circle cx="76" cy="340" r="12" fill="#78F0B0" />
        <text x="76" y="344" fill="#07111F" fontSize="10" fontFamily="monospace" fontWeight="700" textAnchor="middle">04</text>
        <circle cx="304" cy="84" r="12" fill="#78F0B0" />
        <text x="304" y="88" fill="#07111F" fontSize="10" fontFamily="monospace" fontWeight="700" textAnchor="middle">05</text>
      </svg>
    </div>
  );
}
