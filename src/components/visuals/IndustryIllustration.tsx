import React from 'react';
import type { IndustryId } from '@/data/dimaData';

export default function IndustryIllustration({ industry }: { industry: IndustryId }) {
  if (industry === 'pastry') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="Illustrative pastry shop refrigerated vitrines and POS vital circuits"
      >
        <rect width="480" height="260" fill="#0B1624" />
        <path d="M0 212 H480" stroke="#223244" strokeWidth="1.5" />
        {/* Cold Display Vitrine */}
        <rect x="36" y="76" width="220" height="136" rx="8" fill="#101820" stroke="#78F0B0" strokeOpacity="0.4" />
        <rect x="52" y="92" width="188" height="74" rx="4" fill="#162231" />
        <path d="M52 130 H240" stroke="#89949C" strokeOpacity="0.3" />
        {/* Pastry trays silhouettes */}
        <circle cx="92" cy="116" r="10" fill="#B6F36B" fillOpacity="0.24" stroke="#B6F36B" strokeWidth="1.2" />
        <circle cx="132" cy="116" r="10" fill="#B6F36B" fillOpacity="0.24" stroke="#B6F36B" strokeWidth="1.2" />
        <circle cx="172" cy="116" r="10" fill="#B6F36B" fillOpacity="0.24" stroke="#B6F36B" strokeWidth="1.2" />
        <rect x="76" y="142" width="44" height="14" rx="4" fill="#78F0B0" fillOpacity="0.25" />
        <rect x="132" y="142" width="44" height="14" rx="4" fill="#78F0B0" fillOpacity="0.25" />
        <rect x="188" y="142" width="36" height="14" rx="4" fill="#78F0B0" fillOpacity="0.25" />
        {/* Digital thermostat badge */}
        <rect x="54" y="178" width="90" height="22" rx="4" fill="#07111F" stroke="#78F0B0" strokeOpacity="0.5" />
        <text x="99" y="193" fill="#78F0B0" fontSize="11" fontFamily="monospace" textAnchor="middle">
          COLD: +2.4°C
        </text>
        {/* POS & Espresso Counter */}
        <rect x="290" y="128" width="150" height="84" rx="6" fill="#101820" stroke="#334155" />
        <rect x="312" y="88" width="46" height="36" rx="4" fill="#162231" stroke="#B6F36B" />
        <rect x="320" y="96" width="30" height="16" rx="2" fill="#B6F36B" fillOpacity="0.35" />
        <rect x="378" y="78" width="44" height="50" rx="5" fill="#162231" stroke="#89949C" strokeOpacity="0.4" />
        {/* Vital Protected Line */}
        <path d="M146 54 H335 V88 M146 54 V76" stroke="#B6F36B" strokeWidth="2" className="animate-energy-flow" />
        <rect x="172" y="24" width="144" height="22" rx="11" fill="#07111F" stroke="#B6F36B" strokeOpacity="0.6" />
        <text x="244" y="39" fill="#B6F36B" fontSize="10" fontFamily="monospace" textAnchor="middle">
          VITAL BUS · &lt;20 MS
        </text>
      </svg>
    );
  }

  if (industry === 'gym') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="Illustrative private gym cardio treadmills, lighting and access control circuits"
      >
        <rect width="480" height="260" fill="#0B1624" />
        {/* Ceiling linear LEDs */}
        <rect x="52" y="28" width="130" height="5" rx="2.5" fill="#78F0B0" fillOpacity="0.85" />
        <rect x="210" y="28" width="130" height="5" rx="2.5" fill="#78F0B0" fillOpacity="0.85" />
        <path d="M0 214 H480" stroke="#223244" strokeWidth="1.5" />
        {/* Treadmills */}
        {[58, 174].map((x, idx) => (
          <g key={idx}>
            <path d={`M${x} 206 L${x + 88} 206 L${x + 96} 194 H${x + 12} Z`} fill="#162231" stroke="#89949C" strokeOpacity="0.5" />
            <path d={`M${x + 78} 194 L${x + 92} 122`} stroke="#89949C" strokeWidth="4" strokeLinecap="round" />
            <rect x={x + 68} y="106" width="38" height="22" rx="4" fill="#101820" stroke="#B6F36B" />
            <rect x={x + 74} y="112" width="26" height="10" rx="2" fill="#B6F36B" fillOpacity="0.35" />
          </g>
        ))}
        {/* Access Control Gate */}
        <rect x="330" y="130" width="98" height="84" rx="6" fill="#101820" stroke="#78F0B0" strokeOpacity="0.5" />
        <rect x="346" y="144" width="66" height="20" rx="4" fill="#07111F" stroke="#78F0B0" />
        <text x="379" y="158" fill="#78F0B0" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
          ACCESS: ON
        </text>
        {/* Silent badge */}
        <rect x="356" y="28" width="96" height="22" rx="11" fill="#07111F" stroke="#78F0B0" strokeOpacity="0.6" />
        <text x="404" y="43" fill="#78F0B0" fontSize="10" fontFamily="monospace" textAnchor="middle">
          0 dB INDOOR
        </text>
        <path d="M112 62 H379 V130 M112 62 V106 M262 62 V106" stroke="#78F0B0" strokeWidth="1.8" className="animate-energy-flow" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 260"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label="Illustrative urban hotel reception PMS, IT and kitchen refrigeration circuits"
    >
      <rect width="480" height="260" fill="#0B1624" />
      <path d="M0 214 H480" stroke="#223244" strokeWidth="1.5" />
      {/* Reception Desk & PMS */}
      <rect x="44" y="142" width="210" height="72" rx="6" fill="#101820" stroke="#B6F36B" strokeOpacity="0.45" />
      <rect x="74" y="96" width="62" height="40" rx="4" fill="#162231" stroke="#B6F36B" />
      <rect x="82" y="104" width="46" height="20" rx="2" fill="#B6F36B" fillOpacity="0.3" />
      <rect x="156" y="114" width="44" height="22" rx="4" fill="#07111F" stroke="#78F0B0" strokeOpacity="0.6" />
      <text x="178" y="129" fill="#78F0B0" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        PMS / IT
      </text>
      {/* Kitchen Cold Unit */}
      <rect x="292" y="78" width="144" height="136" rx="8" fill="#101820" stroke="#78F0B0" strokeOpacity="0.45" />
      <line x1="364" y1="78" x2="364" y2="214" stroke="#243447" strokeWidth="1.5" />
      <rect x="310" y="96" width="38" height="14" rx="3" fill="#07111F" stroke="#B6F36B" strokeOpacity="0.6" />
      <text x="329" y="106" fill="#B6F36B" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
        3-PH
      </text>
      <rect x="382" y="96" width="38" height="14" rx="3" fill="#07111F" stroke="#78F0B0" strokeOpacity="0.6" />
      <text x="401" y="106" fill="#78F0B0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
        -18°C
      </text>
      {/* Relay Bus */}
      <path d="M105 56 H364 V78 M105 56 V96" stroke="#B6F36B" strokeWidth="2" className="animate-energy-flow" />
      <rect x="160" y="24" width="160" height="22" rx="11" fill="#07111F" stroke="#B6F36B" strokeOpacity="0.6" />
      <text x="240" y="39" fill="#B6F36B" fontSize="10" fontFamily="monospace" textAnchor="middle">
        ZERO REBOOT · &lt;20 MS
      </text>
    </svg>
  );
}
