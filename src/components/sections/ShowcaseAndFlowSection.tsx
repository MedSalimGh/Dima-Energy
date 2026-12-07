'use client';

import React from 'react';
import { Cpu, BatteryCharging, Zap, Shield, Wifi, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import type { OperatingModeId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface ShowcaseAndFlowSectionProps {
  activeHotspot: string;
  onSelectHotspot: (id: string) => void;
  mode: OperatingModeId;
  onChangeMode: (mode: OperatingModeId) => void;
}

const HOTSPOT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  inverter: Cpu,
  lifepo4: BatteryCharging,
  switchover: Zap,
  subpanel: Shield,
  telemetry: Wifi,
};

export default function ShowcaseAndFlowSection({
  activeHotspot,
  onSelectHotspot,
  mode,
  onChangeMode,
}: ShowcaseAndFlowSectionProps) {
  const { t, locale } = useLocale();
  const modeOrder: OperatingModeId[] = ['normal', 'outage', 'backup', 'restoration'];

  const isGridAlive = mode === 'normal' || mode === 'restoration';
  const isBatterySupplying = mode === 'outage' || mode === 'backup';
  const isCharging = mode === 'restoration' || mode === 'normal';

  return (
    <section
      id="technology"
      className="blueprint-grid-dark border-b hairline-dark bg-charcoal py-20 text-light lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Section 03 — Introducing DimaEnergy */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-energy">
              {t.showcase.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.showcase.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-light/75 lg:col-span-5">
            {t.showcase.subhead}
          </p>
        </div>

        {/* 5 Technical Architecture Hotspots + Interactive Electrical Flow Diagram */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive Hotspot Selector */}
          <div className="space-y-3 lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">
              {t.showcase.hotspotsTitle}
            </div>
            {Object.entries(t.showcase.hotspots).map(([id, spot]) => {
              const Icon = HOTSPOT_ICONS[id] ?? Cpu;
              const active = activeHotspot === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectHotspot(id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-energy bg-slate shadow-md'
                      : 'border-light/10 bg-navy/70 hover:border-light/30'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        active
                          ? 'border-energy bg-energy text-navy'
                          : 'border-light/15 bg-charcoal text-mint'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-light sm:text-base">
                          {spot.code} · {spot.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{spot.summary}</p>
                      <div className="mt-2 font-mono text-[11px] text-mint">{spot.spec}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 4-Stage Electrical Flow Interactive Diagram */}
          <div className="lg:col-span-7">
            <ElectricBorder
              color={isBatterySupplying ? '#78F0B0' : '#B6F36B'}
              speed={0.95}
              chaos={0.15}
              borderRadius={20}
              displacement={34}
              glowOpacity={0.26}
            >
              <div className="rounded-[19px] border border-light/15 bg-navy p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-light">
                    {t.showcase.cycleTitle}
                  </h3>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                      mode === 'outage'
                        ? 'border-red-400/50 bg-red-500/15 text-red-300'
                        : mode === 'backup'
                          ? 'border-mint/50 bg-mint/15 text-mint'
                          : mode === 'restoration'
                            ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                            : 'border-energy/50 bg-energy/15 text-energy'
                    }`}
                  >
                    {t.showcase.modes[mode].badge}
                  </span>
                </div>

                {/* 4 Mode Buttons */}
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {modeOrder.map((m) => {
                    const active = mode === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onChangeMode(m)}
                        className={`rounded-xl border px-3 py-2.5 text-left font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-energy bg-energy text-navy font-semibold'
                            : 'border-light/12 bg-charcoal text-light/80 hover:border-light/30'
                        }`}
                      >
                        {t.showcase.modes[m].label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Animated SVG Electrical Topology */}
                <div className="mt-6 rounded-xl border border-light/10 bg-[#091423] p-4 sm:p-6">
                  <svg
                    viewBox="0 0 640 230"
                    className="h-auto w-full"
                    fill="none"
                    role="img"
                    aria-label={t.showcase.modes[mode].title}
                  >
                    {/* STEG Grid Node */}
                    <rect
                      x="24"
                      y="72"
                      width="136"
                      height="84"
                      rx="10"
                      fill="#101820"
                      stroke={isGridAlive ? '#B6F36B' : '#EF4444'}
                      strokeWidth="1.6"
                    />
                    <text
                      x="92"
                      y="108"
                      fill="#F5F7F4"
                      fontSize="12"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {locale === 'fr' ? 'RÉSEAU STEG' : 'STEG GRID'}
                    </text>
                    <text
                      x="92"
                      y="130"
                      fill={isGridAlive ? '#78F0B0' : '#FCA5A5'}
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {isGridAlive
                        ? locale === 'fr'
                          ? '230V · ACTIF'
                          : '230V · ACTIVE'
                        : locale === 'fr'
                          ? '0V · ISOLÉ'
                          : '0V · ISOLATED'}
                    </text>

                    {/* Hybrid Inverter + <20ms Switch */}
                    <rect
                      x="248"
                      y="46"
                      width="144"
                      height="112"
                      rx="12"
                      fill="#162231"
                      stroke="#B6F36B"
                      strokeWidth="1.6"
                    />
                    <text
                      x="320"
                      y="86"
                      fill="#F5F7F4"
                      fontSize="12"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      DimaEnergy
                    </text>
                    <text
                      x="320"
                      y="106"
                      fill="#B6F36B"
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {locale === 'fr' ? 'HYBRIDE + <20 MS' : 'HYBRID + <20 MS'}
                    </text>
                    <rect
                      x="274"
                      y="122"
                      width="92"
                      height="18"
                      rx="4"
                      fill="#07111F"
                      stroke="#78F0B0"
                      strokeOpacity="0.45"
                    />
                    <text
                      x="320"
                      y="135"
                      fill="#78F0B0"
                      fontSize="9.5"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {mode === 'outage'
                        ? locale === 'fr'
                          ? 'BASCULE: 14 MS'
                          : 'SWITCH: 14 MS'
                        : locale === 'fr'
                          ? 'PROTECTION ACTIVE'
                          : 'SURGE GUARD ON'}
                    </text>

                    {/* LiFePO4 Battery Stack */}
                    <rect
                      x="248"
                      y="180"
                      width="144"
                      height="40"
                      rx="8"
                      fill="#101820"
                      stroke="#78F0B0"
                      strokeWidth="1.5"
                    />
                    <text
                      x="320"
                      y="204"
                      fill="#78F0B0"
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      LiFePO4{' '}
                      {isBatterySupplying
                        ? locale === 'fr'
                          ? 'DÉCHARGE'
                          : 'DISCHARGING'
                        : isCharging
                          ? locale === 'fr'
                            ? 'MAINTIEN / CHARGE'
                            : 'FLOAT / CHARGE'
                          : locale === 'fr'
                            ? 'PRÊT'
                            : 'READY'}
                    </text>

                    {/* Vital Loads Node */}
                    <rect
                      x="480"
                      y="72"
                      width="136"
                      height="84"
                      rx="10"
                      fill="#101820"
                      stroke="#78F0B0"
                      strokeWidth="1.6"
                    />
                    <text
                      x="548"
                      y="106"
                      fill="#F5F7F4"
                      fontSize="12"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {locale === 'fr' ? 'CIRCUITS VITAUX' : 'VITAL LOADS'}
                    </text>
                    <text
                      x="548"
                      y="128"
                      fill="#B6F36B"
                      fontSize="10.5"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {locale === 'fr' ? 'FROID · POS · IT' : 'COLD · POS · IT'}
                    </text>

                    {/* Flow paths */}
                    <path
                      d="M160 114 H248"
                      stroke={isGridAlive ? '#B6F36B' : '#EF4444'}
                      strokeWidth="2.5"
                      strokeOpacity={isGridAlive ? 0.95 : 0.35}
                      className={isGridAlive ? 'animate-energy-flow' : ''}
                    />
                    <path
                      d="M392 114 H480"
                      stroke="#B6F36B"
                      strokeWidth="2.5"
                      className="animate-energy-flow"
                    />
                    <path
                      d="M320 158 V180"
                      stroke="#78F0B0"
                      strokeWidth="2.5"
                      className="animate-energy-flow"
                    />
                  </svg>
                </div>

                {/* Active Cycle Explanation */}
                <div className="mt-5 rounded-xl border border-light/10 bg-charcoal p-5">
                  <div className="font-display text-lg font-semibold text-light">
                    {t.showcase.modes[mode].title}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-light/75">
                    {t.showcase.modes[mode].description}
                  </p>
                  <div className="mt-3 flex items-center gap-2 font-mono text-xs text-energy">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.showcase.modes[mode].flowNote}</span>
                  </div>
                </div>
              </div>
            </ElectricBorder>
          </div>
        </div>

        {/* Section 04 — How It Works (4-Step Sequence) */}
        <div className="mt-24 border-t hairline-dark pt-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-mint">
                {t.howItWorks.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {t.howItWorks.headline}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              {t.howItWorks.subhead}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.number}
                data-gsap-card
                className="flex flex-col justify-between rounded-2xl border border-light/10 bg-navy p-6"
              >
                <div>
                  <div className="font-mono text-3xl font-bold text-energy/90 tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-light">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
                <div className="mt-5 border-t border-light/10 pt-3 font-mono text-[11px] text-mint">
                  {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
