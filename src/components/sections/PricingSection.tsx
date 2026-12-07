'use client';

import React, { useState } from 'react';
import { Check, Info, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { PACKAGES, type PackageId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface PricingSectionProps {
  onSelectPack: (packId: PackageId) => void;
}

export default function PricingSection({ onSelectPack }: PricingSectionProps) {
  const { t, locale } = useLocale();
  const [annual, setAnnual] = useState(false);
  const numFormat = new Intl.NumberFormat(locale === 'fr' ? 'fr-TN' : 'en-US');

  return (
    <section
      id="pricing"
      className="blueprint-grid-light border-b hairline-light bg-light py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
              {t.pricing.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              {t.pricing.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.pricing.subhead}
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex self-start rounded-xl border border-navy/15 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                !annual ? 'bg-navy text-energy' : 'text-slate-600 hover:text-navy'
              }`}
            >
              {t.pricing.billingMonthly}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                annual ? 'bg-navy text-energy' : 'text-slate-600 hover:text-navy'
              }`}
            >
              <span>{t.pricing.billingAnnual}</span>
              <span className="rounded bg-energy/25 px-1.5 py-0.5 font-mono text-[10px] text-forest">
                {t.pricing.annualSaveTag}
              </span>
            </button>
          </div>
        </div>

        {/* Hypothesis Notice */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-600/25 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-900">
          <Info className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>{t.pricing.hypothesisBanner}</span>
        </div>

        {/* 4 Tiers Grid (Essentiel, Pro Anchored, Intense, DimaCare) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg) => {
            const copy = t.pricing.tiers[pkg.id];
            const displayedPrice =
              annual && pkg.annualMonthlyEqDt !== null ? pkg.annualMonthlyEqDt : pkg.monthlyDt;

            const cardInner = (
              <div
                className={`flex h-full flex-col justify-between rounded-[20px] border p-7 ${
                  pkg.isRecommended
                    ? 'border-energy/40 bg-navy text-light'
                    : pkg.isAddon
                      ? 'border-navy/15 bg-slate-100/80 text-navy'
                      : 'border-navy/15 bg-white text-navy'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{copy.name}</h3>
                    {pkg.isRecommended && (
                      <span className="rounded-full bg-energy px-2.5 py-0.5 font-mono text-[10px] font-bold text-navy">
                        {t.pricing.recommendedBadge}
                      </span>
                    )}
                    {pkg.threePhase && (
                      <span className="rounded-full border border-navy/20 bg-light px-2.5 py-0.5 font-mono text-[10px] font-semibold text-navy">
                        {t.pricing.threePhaseBadge}
                      </span>
                    )}
                    {pkg.isAddon && (
                      <span className="rounded-full border border-forest/30 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-forest">
                        {t.pricing.addonBadge}
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-1.5 font-mono text-xs ${
                      pkg.isRecommended ? 'text-mint' : 'text-forest'
                    }`}
                  >
                    {copy.specsLabel}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold tabular-nums">
                      {numFormat.format(displayedPrice)}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        pkg.isRecommended ? 'text-muted' : 'text-slate-600'
                      }`}
                    >
                      {t.pricing.perMonth}
                    </span>
                  </div>

                  {pkg.annualMonthlyEqDt !== null && (
                    <div
                      className={`mt-1 font-mono text-[11px] tabular-nums ${
                        pkg.isRecommended ? 'text-light/70' : 'text-slate-500'
                      }`}
                    >
                      {annual
                        ? `${numFormat.format(pkg.monthlyDt)} ${locale === 'fr' ? 'DT/mois mensuel' : 'DT/mo monthly'}`
                        : `${numFormat.format(pkg.annualMonthlyEqDt)} ${locale === 'fr' ? 'DT/mois' : 'DT/mo'} ${t.pricing.annualEqNote}`}
                    </div>
                  )}

                  <div
                    className={`mt-3 rounded-lg border px-3 py-2 font-mono text-xs tabular-nums ${
                      pkg.isRecommended
                        ? 'border-light/15 bg-charcoal text-light/90'
                        : 'border-navy/10 bg-light text-navy'
                    }`}
                  >
                    {t.pricing.installPrefix}{' '}
                    <strong>{numFormat.format(pkg.installFeeDt)} DT</strong>
                  </div>

                  <p
                    className={`mt-4 text-xs leading-relaxed ${
                      pkg.isRecommended ? 'text-light/80' : 'text-slate-600'
                    }`}
                  >
                    {copy.profile}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {copy.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs sm:text-[13px]">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.isRecommended ? 'text-energy' : 'text-forest'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPack(pkg.id)}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    pkg.isRecommended
                      ? 'border border-energy/50 bg-[#091423] text-energy hover:bg-energy hover:text-navy'
                      : 'border border-navy/20 bg-navy text-light hover:bg-charcoal'
                  }`}
                >
                  <span>{t.pricing.selectCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );

            if (pkg.isRecommended) {
              return (
                <ElectricBorder
                  key={pkg.id}
                  color="#B6F36B"
                  speed={1.1}
                  chaos={0.18}
                  borderRadius={21}
                  displacement={36}
                  glowOpacity={0.3}
                >
                  {cardInner}
                </ElectricBorder>
              );
            }

            return <div key={pkg.id}>{cardInner}</div>;
          })}
        </div>

        <p className="mt-6 text-xs text-slate-600">{t.pricing.autonomyCaveat}</p>

        {/* Interactive Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-2xl border hairline-light bg-white">
          <div className="border-b hairline-light bg-navy px-6 py-4 text-light">
            <h3 className="font-display text-lg font-semibold">{t.pricing.comparisonTitle}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b hairline-light bg-light/70 font-mono text-xs uppercase text-slate-600">
                  <th className="px-5 py-3.5 font-semibold">{t.pricing.comparisonHeaders.feature}</th>
                  <th className="px-5 py-3.5 font-semibold">{t.pricing.comparisonHeaders.essentiel}</th>
                  <th className="bg-energy/20 px-5 py-3.5 font-bold text-navy">
                    {t.pricing.comparisonHeaders.pro}
                  </th>
                  <th className="px-5 py-3.5 font-semibold">{t.pricing.comparisonHeaders.intense}</th>
                  <th className="px-5 py-3.5 font-semibold">{t.pricing.comparisonHeaders.dimacare}</th>
                </tr>
              </thead>
              <tbody>
                {t.pricing.comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b hairline-light last:border-b-0">
                    <td className="px-5 py-3.5 font-medium text-navy">{row.label}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                      {row.values.essentiel}
                    </td>
                    <td className="bg-energy/10 px-5 py-3.5 font-mono text-xs font-semibold text-navy tabular-nums">
                      {row.values.pro}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                      {row.values.intense}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 tabular-nums">
                      {row.values.dimacare}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
