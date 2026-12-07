'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, MessageSquare, Zap, ArrowRight, Shield } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { TELEMETRY_MODES, type OperatingModeId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface MonitoringSectionProps {
  mode: OperatingModeId;
  onChangeMode: (mode: OperatingModeId) => void;
  onRequestDemo: () => void;
}

export default function MonitoringSection({
  mode,
  onChangeMode,
  onRequestDemo,
}: MonitoringSectionProps) {
  const { t, locale } = useLocale();
  const data = TELEMETRY_MODES[mode];
  const modeOrder: OperatingModeId[] = ['normal', 'outage', 'backup', 'restoration'];

  const hours = Math.floor(data.backupMinutes / 60);
  const mins = data.backupMinutes % 60;
  const isOutage = mode === 'outage' || mode === 'backup';

  const inverterStateLabel =
    mode === 'normal'
      ? t.monitoring.inverterBypass
      : mode === 'restoration'
        ? t.monitoring.inverterCharging
        : t.monitoring.inverterBattery;

  // Build SVG polyline points for load curve
  const chartWidth = 460;
  const chartHeight = 140;
  const maxVal = 7.0;
  const points = data.series
    .map((val, idx) => {
      const x = (idx / (data.series.length - 1)) * chartWidth;
      const y = chartHeight - (val / maxVal) * (chartHeight - 20) - 10;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className="blueprint-grid-dark border-b hairline-dark bg-charcoal py-20 text-light lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-200">
              {t.monitoring.demoBadge}
            </div>
            <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-mint">
              {t.monitoring.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.monitoring.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.monitoring.subhead}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start">
            <button
              type="button"
              onClick={onRequestDemo}
              className="inline-flex items-center gap-2 rounded-xl bg-energy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-mint cursor-pointer"
            >
              <span>{t.monitoring.ctaExplore}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <ElectricBorder
              color="#B6F36B"
              speed={1.0}
              chaos={0.16}
              borderRadius={13}
              displacement={22}
              glowOpacity={0.24}
            >
              <Link
                href="/portal"
                className="inline-flex items-center gap-2 rounded-xl bg-[#091423] px-5 py-3 text-sm font-bold text-energy transition-colors hover:bg-[#102136]"
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>{portalCopy[locale].gateway.openPortalCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ElectricBorder>
          </div>
        </div>

        {/* Simulated Cockpit Console */}
        <div className="mt-10">
          <ElectricBorder
            color={isOutage ? '#78F0B0' : '#B6F36B'}
            speed={0.85}
            chaos={0.14}
            borderRadius={22}
            displacement={34}
            glowOpacity={0.26}
          >
            <div className="rounded-[21px] border border-light/15 bg-navy p-5 sm:p-8">
              {/* Top Simulator Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline-dark pb-5">
                <div className="flex items-center gap-2 font-mono text-xs text-light">
                  <Activity className="h-4 w-4 text-energy" aria-hidden="true" />
                  <span>SITE_ID: SFAX-PILOT-01 · 8 kW / 10 kWh</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {modeOrder.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onChangeMode(m)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                        mode === m
                          ? 'border-energy bg-energy text-navy font-semibold'
                          : 'border-light/15 bg-charcoal text-light/80 hover:border-light/40'
                      }`}
                    >
                      {t.showcase.modes[m].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6 Live KPI Tiles */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.gridStatus}
                  </div>
                  <div
                    className={`mt-2 font-mono text-xs font-bold ${
                      isOutage ? 'text-red-300' : 'text-energy'
                    }`}
                  >
                    {isOutage ? t.monitoring.gridCut : t.monitoring.gridOnline}
                  </div>
                </div>

                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.soc}
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-mint tabular-nums">
                    {data.socPct}%
                  </div>
                </div>

                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.backupLeft}
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-energy tabular-nums">
                    {hours}h {String(mins).padStart(2, '0')}m
                  </div>
                </div>

                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.consumption}
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-light tabular-nums">
                    {data.loadKw.toFixed(1)} kW
                  </div>
                </div>

                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.voltage}
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-light tabular-nums">
                    {data.voltageV} V
                  </div>
                </div>

                <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                  <div className="font-mono text-[10px] uppercase text-muted">
                    {t.monitoring.metrics.inverterStatus}
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold text-mint">
                    {inverterStateLabel}
                  </div>
                </div>
              </div>

              {/* Chart + Events + WhatsApp Alerts */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                {/* Historical Consumption Chart */}
                <div className="rounded-xl border border-light/10 bg-charcoal p-5 lg:col-span-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-light">
                      {t.monitoring.chartTitle}
                    </span>
                    <span className="font-mono text-[10px] text-mint">
                      {locale === 'fr' ? 'Fenêtre 24h' : '24h window'}
                    </span>
                  </div>
                  <div className="mt-4">
                    <svg
                      viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                      className="h-36 w-full overflow-visible"
                      role="img"
                      aria-label={t.monitoring.chartTitle}
                    >
                      <line x1="0" y1="35" x2={chartWidth} y2="35" stroke="#1E293B" strokeDasharray="4 4" />
                      <line x1="0" y1="85" x2={chartWidth} y2="85" stroke="#1E293B" strokeDasharray="4 4" />
                      <polyline
                        fill="none"
                        stroke="#B6F36B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={points}
                      />
                    </svg>
                  </div>
                </div>

                {/* Recent Events */}
                <div className="rounded-xl border border-light/10 bg-charcoal p-5 lg:col-span-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-light">
                    <Zap className="h-3.5 w-3.5 text-energy" aria-hidden="true" />
                    <span>{t.monitoring.eventsTitle}</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {t.monitoring.eventsByMode[mode].map((ev) => (
                      <div key={ev.time + ev.tag} className="border-b border-light/10 pb-2.5 last:border-b-0">
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-energy">{ev.tag}</span>
                          <span className="text-muted tabular-nums">{ev.time}</span>
                        </div>
                        <p className="mt-1 text-xs text-light/85">{ev.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated WhatsApp Manager Alerts */}
                <div className="rounded-xl border border-mint/25 bg-[#0A1C19] p-5 lg:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-mint">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.monitoring.whatsappTitle}</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {t.monitoring.whatsappMessages[mode].map((msg) => (
                      <div
                        key={msg.title + msg.time}
                        className="rounded-xl border border-mint/20 bg-navy/90 p-3.5"
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] text-mint">
                          <span>{msg.title}</span>
                          <span className="tabular-nums">{msg.time}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-light/85">{msg.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </div>
    </section>
  );
}
