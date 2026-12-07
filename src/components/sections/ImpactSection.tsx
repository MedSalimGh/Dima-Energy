'use client';

import React, { useState } from 'react';
import { ExternalLink, Leaf, AlertCircle } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { CARBON_DEFAULTS, INSTITUTIONAL_SOURCES } from '@/data/dimaData';

export default function ImpactSection() {
  const { t, locale } = useLocale();
  const [annualHours, setAnnualHours] = useState<number>(120);
  const [avgLoadKw, setAvgLoadKw] = useState<number>(4.5);
  const [gridFactorG, setGridFactorG] = useState<number>(CARBON_DEFAULTS.stegPlantFactorGPerKwh);
  const [solarSharePct, setSolarSharePct] = useState<number>(0);

  const backupKwh = annualHours * avgLoadKw;
  // Scenario A: Diesel generator direct combustion emissions
  const dieselKg = Math.round(
    backupKwh * CARBON_DEFAULTS.dieselLitersPerKwh * CARBON_DEFAULTS.dieselKgCo2PerLiter
  );
  // Scenario B: Grid + Solar-assisted charging emissions (88% round-trip efficiency)
  const roundTripEfficiency = 0.88;
  const gridPortionKwh = (backupKwh * (1 - solarSharePct / 100)) / roundTripEfficiency;
  const dimaKg = Math.round((gridPortionKwh * gridFactorG) / 1000);
  const diffKg = dieselKg - dimaKg;
  const showsReduction = diffKg > 0;

  const numFormat = new Intl.NumberFormat(locale === 'fr' ? 'fr-TN' : 'en-US');
  const contextSources = INSTITUTIONAL_SOURCES.filter((s) =>
    ['ndc3', 'steg2024', 'anme', 'snte'].includes(s.id)
  );

  return (
    <section
      id="impact"
      className="blueprint-grid-light border-b hairline-light bg-light py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
              {t.impact.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              {t.impact.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5">
            {t.impact.subhead}
          </p>
        </div>

        {/* 5.1 Tunisia Institutional Context Cards */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-semibold text-navy">
              {t.impact.contextTitle}
            </h3>
            <span className="text-xs text-slate-600">{t.impact.contextNote}</span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contextSources.map((src) => {
              const cardCopy = t.impact.sourceCards[src.id];
              return (
                <div
                  key={src.id}
                  className="flex flex-col justify-between rounded-2xl border hairline-light bg-white p-6"
                >
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase text-forest">
                      {src.dateLabel}
                    </div>
                    {src.metricValue && (
                      <div className="mt-2 font-mono text-2xl font-bold text-navy tabular-nums">
                        {src.metricValue}
                      </div>
                    )}
                    <h4 className="mt-2 font-display text-base font-semibold text-navy">
                      {cardCopy?.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {cardCopy?.context}
                    </p>
                  </div>

                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 border-t hairline-light pt-3 font-mono text-[11px] font-semibold text-forest hover:underline"
                  >
                    <span>{src.organization}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5.2 Carbon Footprint & Methodology Calculator */}
        <div className="mt-14 rounded-2xl border hairline-light bg-navy p-7 text-light sm:p-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-mint">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>{t.impact.calculator.methodologyLabel}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              {t.impact.calculator.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.impact.calculator.subhead}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Inputs */}
            <div className="space-y-5 lg:col-span-6">
              <label className="block text-xs">
                <span className="mb-1.5 flex justify-between font-medium text-light">
                  <span>{t.impact.calculator.outageHoursYear}</span>
                  <span className="font-mono text-energy tabular-nums">
                    {annualHours} {locale === 'fr' ? 'h/an' : 'h/yr'}
                  </span>
                </span>
                <input
                  type="range"
                  min={20}
                  max={400}
                  step={10}
                  value={annualHours}
                  onChange={(e) => setAnnualHours(Number(e.target.value))}
                  className="w-full accent-[#B6F36B]"
                />
              </label>

              <label className="block text-xs">
                <span className="mb-1.5 flex justify-between font-medium text-light">
                  <span>{t.impact.calculator.avgLoadKw}</span>
                  <span className="font-mono text-energy tabular-nums">{avgLoadKw.toFixed(1)} kW</span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={12}
                  step={0.5}
                  value={avgLoadKw}
                  onChange={(e) => setAvgLoadKw(Number(e.target.value))}
                  className="w-full accent-[#B6F36B]"
                />
              </label>

              <label className="block text-xs">
                <span className="mb-1.5 block font-medium text-light">
                  {t.impact.calculator.gridFactorLabel}
                </span>
                <select
                  value={gridFactorG}
                  onChange={(e) => setGridFactorG(Number(e.target.value))}
                  className="w-full rounded-xl border border-light/15 bg-charcoal px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                >
                  <option value={CARBON_DEFAULTS.stegPlantFactorGPerKwh} className="bg-charcoal text-light">
                    {t.impact.calculator.gridFactorPlantOption}
                  </option>
                  <option value={CARBON_DEFAULTS.gridConsumptionSensitivityGPerKwh} className="bg-charcoal text-light">
                    {t.impact.calculator.gridFactorFullOption}
                  </option>
                </select>
              </label>

              <label className="block text-xs">
                <span className="mb-1.5 flex justify-between font-medium text-light">
                  <span>{t.impact.calculator.solarShareLabel}</span>
                  <span className="font-mono text-mint tabular-nums">{solarSharePct}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={solarSharePct}
                  onChange={(e) => setSolarSharePct(Number(e.target.value))}
                  className="w-full accent-[#78F0B0]"
                />
              </label>
            </div>

            {/* Outputs & LCA Transparency */}
            <div className="space-y-4 lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-light/12 bg-charcoal p-5">
                  <div className="text-xs text-muted">{t.impact.calculator.baselineLabel}</div>
                  <div className="mt-2 font-mono text-3xl font-bold text-amber-300 tabular-nums">
                    {numFormat.format(dieselKg)}{' '}
                    <span className="text-sm font-normal text-muted">
                      {locale === 'fr' ? 'kgCO2e/an' : 'kgCO2e/yr'}
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-light/12 bg-charcoal p-5">
                  <div className="text-xs text-muted">{t.impact.calculator.proposedLabel}</div>
                  <div className="mt-2 font-mono text-3xl font-bold text-mint tabular-nums">
                    {numFormat.format(dimaKg)}{' '}
                    <span className="text-sm font-normal text-muted">
                      {locale === 'fr' ? 'kgCO2e/an' : 'kgCO2e/yr'}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-xl border p-5 ${
                  showsReduction
                    ? 'border-energy/40 bg-energy/10'
                    : 'border-amber-400/40 bg-amber-400/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-light/85">
                    {t.impact.calculator.deltaLabel}
                  </span>
                  {showsReduction && (
                    <span className="font-mono text-xl font-bold text-energy tabular-nums">
                      −{numFormat.format(diffKg)} {locale === 'fr' ? 'kgCO2e/an' : 'kgCO2e/yr'}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-light/85">
                  {showsReduction
                    ? t.impact.calculator.avoidedTag
                    : t.impact.calculator.noReductionTag}
                </p>
              </div>

              <div className="rounded-xl border border-light/10 bg-charcoal/80 p-4 text-xs leading-relaxed text-muted">
                <div className="flex items-center gap-1.5 font-semibold text-light">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>{t.impact.calculator.lcaNoteTitle}</span>
                </div>
                <p className="mt-1.5">{t.impact.calculator.lcaNoteBody}</p>
                <p className="mt-2 border-t border-light/10 pt-2 font-mono text-[11px] text-light/70">
                  {t.impact.calculator.methodologyBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5.3 Environmental Commitment Roadmap (4 Pillars) */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold text-navy">
              {t.impact.roadmapTitle}
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">{t.impact.roadmapNote}</p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.impact.pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col justify-between rounded-2xl border hairline-light bg-white p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-forest">{pillar.code}</span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-navy">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{pillar.body}</p>
                </div>
                <div className="mt-5 border-t hairline-light pt-3 font-mono text-[11px] font-semibold text-forest">
                  {pillar.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
