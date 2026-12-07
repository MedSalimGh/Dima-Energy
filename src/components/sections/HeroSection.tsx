'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, Layers, ShieldCheck, Activity, Zap, VolumeX, Play } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import type { OperatingModeId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';
import CanvasErrorBoundary from '@/components/ui/CanvasErrorBoundary';
import HardwareFallbackSvg from '@/components/visuals/HardwareFallbackSvg';

const DimaCabinetScene = dynamic(() => import('@/components/three/DimaCabinetScene'), {
  ssr: false,
  loading: () => <HardwareFallbackSvg />,
});

interface HeroSectionProps {
  onRequestDemo: () => void;
  activeHotspot: string;
  onSelectHotspot: (id: string) => void;
  mode: OperatingModeId;
  onChangeMode: (mode: OperatingModeId) => void;
}

export default function HeroSection({
  onRequestDemo,
  activeHotspot,
  onSelectHotspot,
  mode,
  onChangeMode,
}: HeroSectionProps) {
  const { t } = useLocale();
  const [exploded, setExploded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const hotspotTitles = Object.fromEntries(
    Object.entries(t.showcase.hotspots).map(([k, v]) => [k, `${v.code} ${v.title}`])
  );

  const trustIcons = [VolumeX, Zap, ShieldCheck, Activity];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b hairline-dark bg-navy pt-12 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural grid & directional top glow */}
      <div aria-hidden="true" className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(182,243,107,0.34) 0%, rgba(120,240,176,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy */}
          <div className="space-y-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-mint/25 bg-slate/90 px-3.5 py-1.5 font-mono text-xs text-mint">
              <span className="h-2 w-2 rounded-full bg-energy animate-pulse" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-light sm:text-5xl lg:text-6xl xl:text-[64px] xl:leading-[1.05]">
              {t.hero.headlineStart}{' '}
              <span className="block text-energy mt-1">{t.hero.headlineAccent}</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-light/80 sm:text-lg">
              {t.hero.subtext}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <ElectricBorder
                color="#B6F36B"
                speed={1.1}
                chaos={0.18}
                borderRadius={9999}
                displacement={30}
                glowOpacity={0.32}
              >
                <a
                  href="#technology"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#091423] px-7 py-3.5 text-sm font-bold tracking-wide text-energy uppercase transition-colors hover:bg-[#102136] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </ElectricBorder>

              <ElectricBorder
                color="#78F0B0"
                speed={0.8}
                chaos={0.14}
                borderRadius={9999}
                displacement={26}
                glowOpacity={0.26}
              >
                <button
                  type="button"
                  onClick={onRequestDemo}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B1829] px-7 py-3.5 text-sm font-bold tracking-wide text-mint uppercase transition-colors hover:bg-[#12243A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.ctaSecondary}</span>
                </button>
              </ElectricBorder>
            </div>

            {/* Promotional Film Shortcut */}
            <div>
              <a
                href="#promo-film"
                className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-charcoal/85 px-4 py-2 font-mono text-xs font-medium text-mint transition-colors hover:border-energy hover:text-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{t.documentation.promoFilm.heroLinkLabel}</span>
              </a>
            </div>

            {/* Trust / Technology Strip */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {t.hero.trustStrip.map((item, idx) => {
                const Icon = trustIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-light/10 bg-charcoal/80 p-3.5"
                  >
                    <Icon className="mb-2 h-4 w-4 text-energy" aria-hidden="true" />
                    <div className="text-xs font-semibold text-light">{item.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-muted">{item.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Cabinet Protagonist */}
          <div className="lg:col-span-6">
            <ElectricBorder
              color={mode === 'outage' || mode === 'backup' ? '#78F0B0' : '#B6F36B'}
              speed={0.85}
              chaos={0.16}
              borderRadius={22}
              displacement={38}
              glowOpacity={0.28}
            >
              <div className="overflow-hidden rounded-[21px] border border-light/15 bg-[#091423]">
                {/* Top Telemetry Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline-dark bg-charcoal/90 px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        mode === 'outage' ? 'bg-amber-400' : 'bg-mint'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{t.hero.renderBadge}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onChangeMode(mode === 'outage' ? 'normal' : 'outage')}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                        mode === 'outage'
                          ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                          : 'border-light/15 bg-slate text-light/85 hover:border-energy/50'
                      }`}
                    >
                      {t.showcase.modes[mode].badge}
                    </button>
                    <button
                      type="button"
                      onClick={() => setExploded((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-energy/40 bg-energy/10 px-2.5 py-1 font-mono text-[11px] font-medium text-energy transition-colors hover:bg-energy/20 cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exploded ? t.hero.assembleToggle : t.hero.explodeToggle}</span>
                    </button>
                  </div>
                </div>

                {/* 3D Canvas Viewport */}
                <div className="relative h-[400px] w-full sm:h-[460px]">
                  <CanvasErrorBoundary fallback={<HardwareFallbackSvg />}>
                    <DimaCabinetScene
                      activeHotspot={activeHotspot}
                      onSelectHotspot={onSelectHotspot}
                      exploded={exploded}
                      mode={mode}
                      hotspotTitles={hotspotTitles}
                      reducedMotion={reducedMotion}
                    />
                  </CanvasErrorBoundary>
                </div>

                {/* Quick Hotspot Selector Strip + Selected Readout */}
                <div className="border-t hairline-dark bg-charcoal/95 px-5 py-4">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {Object.entries(t.showcase.hotspots).map(([id, spot]) => {
                      const active = activeHotspot === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSelectHotspot(id)}
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-energy bg-energy text-navy'
                              : 'border-light/15 bg-navy text-light/80 hover:border-energy/50'
                          }`}
                        >
                          {spot.code} · {spot.title.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-[11px] text-energy">
                        {t.showcase.hotspots[activeHotspot]?.code} ·{' '}
                        {t.showcase.hotspots[activeHotspot]?.spec}
                      </div>
                      <div className="mt-0.5 font-display text-base font-semibold text-light">
                        {t.showcase.hotspots[activeHotspot]?.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {t.showcase.hotspots[activeHotspot]?.summary}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 border-t border-light/10 pt-2.5 font-mono text-[10px] text-muted">
                    {t.hero.assumptionNote}
                  </p>
                </div>
              </div>
            </ElectricBorder>
          </div>
        </div>
      </div>
    </section>
  );
}
