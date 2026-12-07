'use client';

import React, { useState } from 'react';
import { TrendingUp, CheckCircle2, Info } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { FINANCIAL_ASSUMPTIONS } from '@/data/dimaData';

export default function BusinessModelSection() {
  const { t, locale } = useLocale();
  const [essentielCount, setEssentielCount] = useState<number>(
    FINANCIAL_ASSUMPTIONS.targetBreakevenMix.essentiel
  );
  const [proCount, setProCount] = useState<number>(
    FINANCIAL_ASSUMPTIONS.targetBreakevenMix.pro
  );
  const [dimacareCount, setDimacareCount] = useState<number>(0);

  const mrrDt = essentielCount * 590 + proCount * 950 + dimacareCount * 190;
  // Margin after 48-month leasing, SIM/cloud, and maintenance reserve
  // Essentiel: 590 - 350 = 240 DT; Pro: 950 - 490 = 460 DT; DimaCare: 190 - 45 = 145 DT
  const contributionMarginDt =
    essentielCount * (590 - 350) + proCount * (950 - 490) + dimacareCount * (190 - 45);
  const fixedDt = FINANCIAL_ASSUMPTIONS.fixedMonthlyDt;
  const netBalanceDt = contributionMarginDt - fixedDt;
  const coveragePct = Math.min(100, Math.round((contributionMarginDt / fixedDt) * 100));
  const numFormat = new Intl.NumberFormat(locale === 'fr' ? 'fr-TN' : 'en-US');

  return (
    <section className="blueprint-grid-light border-b hairline-light bg-light py-20 text-navy lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
              {t.businessModel.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              {t.businessModel.headline}
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-600">
              {t.businessModel.subhead}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded border border-amber-600/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-900">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.businessModel.projectionTag}</span>
            </div>
          </div>
        </div>

        {/* Client Pays vs DimaEnergy Delivers */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border hairline-light bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-navy">
              {t.businessModel.customerPaysTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {t.businessModel.customerPaysItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-navy/15 bg-navy p-7 text-light">
            <h3 className="font-display text-xl font-semibold text-energy">
              {t.businessModel.serviceIncludesTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-light/85">
              {t.businessModel.serviceIncludesItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Key Unit Economics Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border hairline-light bg-white p-5">
            <div className="font-mono text-2xl font-bold text-navy tabular-nums">8,000 DT</div>
            <div className="mt-1 text-xs text-slate-600">{t.businessModel.metricsCards.fixedCosts}</div>
          </div>
          <div className="rounded-xl border hairline-light bg-white p-5">
            <div className="font-mono text-2xl font-bold text-navy tabular-nums">350–490 DT</div>
            <div className="mt-1 text-xs text-slate-600">
              {t.businessModel.metricsCards.variableCosts}
            </div>
          </div>
          <div className="rounded-xl border hairline-light bg-white p-5">
            <div className="font-mono text-2xl font-bold text-navy tabular-nums">~600 DT</div>
            <div className="mt-1 text-xs text-slate-600">{t.businessModel.metricsCards.cac}</div>
          </div>
          <div className="rounded-xl border border-forest/30 bg-emerald-50/70 p-5">
            <div className="font-mono text-2xl font-bold text-forest tabular-nums">27 clients</div>
            <div className="mt-1 text-xs font-medium text-navy">
              {t.businessModel.metricsCards.breakeven}
            </div>
          </div>
        </div>

        {/* Interactive Break-Even Simulator */}
        <div className="mt-10 rounded-2xl border hairline-light bg-navy p-7 text-light sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-energy" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold">
                {t.businessModel.simulator.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setEssentielCount(14);
                setProCount(13);
                setDimacareCount(0);
              }}
              className="rounded-lg border border-light/20 bg-charcoal px-3 py-1.5 font-mono text-xs text-energy hover:border-energy cursor-pointer"
            >
              {locale === 'fr' ? 'Réinitialiser Lean Canvas (14E + 13P)' : 'Reset Lean Canvas (14E + 13P)'}
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Sliders */}
            <div className="space-y-6 lg:col-span-5">
              <label className="block text-xs">
                <span className="mb-2 flex justify-between font-medium text-light">
                  <span>{t.businessModel.simulator.essentielSlider}</span>
                  <span className="font-mono text-energy tabular-nums">{essentielCount}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={essentielCount}
                  onChange={(e) => setEssentielCount(Number(e.target.value))}
                  className="w-full accent-[#B6F36B]"
                />
              </label>

              <label className="block text-xs">
                <span className="mb-2 flex justify-between font-medium text-light">
                  <span>{t.businessModel.simulator.proSlider}</span>
                  <span className="font-mono text-energy tabular-nums">{proCount}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={proCount}
                  onChange={(e) => setProCount(Number(e.target.value))}
                  className="w-full accent-[#B6F36B]"
                />
              </label>

              <label className="block text-xs">
                <span className="mb-2 flex justify-between font-medium text-light">
                  <span>{t.businessModel.simulator.dimacareSlider}</span>
                  <span className="font-mono text-mint tabular-nums">{dimacareCount}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={dimacareCount}
                  onChange={(e) => setDimacareCount(Number(e.target.value))}
                  className="w-full accent-[#78F0B0]"
                />
              </label>

              {/* Fixed Costs Breakdown */}
              <div className="rounded-xl border border-light/10 bg-charcoal p-4">
                <div className="font-mono text-[11px] font-semibold text-muted">
                  {t.businessModel.simulator.fixedBreakdownTitle}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  {FINANCIAL_ASSUMPTIONS.fixedBreakdown.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between border-b border-light/5 pb-1"
                    >
                      <span className="text-muted">
                        {t.businessModel.simulator.breakdownLabels[item.key]}
                      </span>
                      <span className="font-mono text-light tabular-nums">
                        {numFormat.format(item.amountDt)} DT
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Metrics & Progress Bar */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-light/12 bg-charcoal p-5">
                  <div className="text-xs text-muted">{t.businessModel.simulator.mrrLabel}</div>
                  <div className="mt-2 font-mono text-3xl font-bold text-energy tabular-nums">
                    {numFormat.format(mrrDt)}{' '}
                    <span className="text-sm font-normal text-muted">DT/mo</span>
                  </div>
                </div>
                <div className="rounded-xl border border-light/12 bg-charcoal p-5">
                  <div className="text-xs text-muted">{t.businessModel.simulator.marginLabel}</div>
                  <div className="mt-2 font-mono text-3xl font-bold text-mint tabular-nums">
                    {numFormat.format(contributionMarginDt)}{' '}
                    <span className="text-sm font-normal text-muted">DT/mo</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-light/12 bg-charcoal p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-muted">{t.businessModel.simulator.breakevenProgress}</span>
                  <span className="font-mono font-bold text-light tabular-nums">
                    {coveragePct}% ({numFormat.format(contributionMarginDt)} /{' '}
                    {numFormat.format(fixedDt)} DT)
                  </span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-navy">
                  <div
                    className={`h-full transition-[width] duration-300 ${
                      netBalanceDt >= 0 ? 'bg-energy' : 'bg-amber-400'
                    }`}
                    style={{ width: `${coveragePct}%` }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-light/10 pt-4">
                  <span className="text-xs text-light/85">
                    {netBalanceDt >= 0
                      ? t.businessModel.simulator.breakevenReached
                      : t.businessModel.simulator.breakevenShortfall}
                  </span>
                  <span
                    className={`font-mono text-xl font-bold tabular-nums ${
                      netBalanceDt >= 0 ? 'text-energy' : 'text-amber-300'
                    }`}
                  >
                    {netBalanceDt >= 0 ? '+' : ''}
                    {numFormat.format(netBalanceDt)} DT/mo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
