'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Calculator, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import type { IndustryId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';

interface ProblemSectionProps {
  onPrefillDemo: (category: IndustryId, estimatedLossDt: number) => void;
}

export default function ProblemSection({ onPrefillDemo }: ProblemSectionProps) {
  const { t, locale } = useLocale();
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId>('pastry');
  const [customers, setCustomers] = useState<number>(
    t.problem.scenarios.pastry.defaultCustomers
  );
  const [ticketDt, setTicketDt] = useState<number>(
    t.problem.scenarios.pastry.defaultTicketDt
  );
  const [durationHours, setDurationHours] = useState<number>(1.5);
  const [spoilageDt, setSpoilageDt] = useState<number>(
    t.problem.scenarios.pastry.defaultSpoilageDt
  );

  const handleSelectScenario = (ind: IndustryId) => {
    setSelectedIndustry(ind);
    const preset = t.problem.scenarios[ind];
    setCustomers(preset.defaultCustomers);
    setTicketDt(preset.defaultTicketDt);
    setSpoilageDt(preset.defaultSpoilageDt);
  };

  const singleOutageLoss = Math.round(customers * ticketDt * (durationHours / 1.5) + spoilageDt);
  const annualizedLoss = singleOutageLoss * 18;
  const numFormat = new Intl.NumberFormat(locale === 'fr' ? 'fr-TN' : 'en-US');

  return (
    <section
      id="solution"
      className="blueprint-grid-light border-b hairline-light bg-light py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Editorial Chapter Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
              {t.problem.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              {t.problem.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5">
            {t.problem.subhead}
          </p>
        </div>

        {/* 3 Lean Canvas Problem Pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.problem.threePains.map((pain, idx) => (
            <div
              key={pain.title}
              className="flex flex-col justify-between rounded-2xl border hairline-light bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-forest">
                    0{idx + 1}
                  </span>
                  <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                  {pain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pain.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Scenarios + Illustrative Outage Cost Calculator */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Scenarios Switcher */}
          <div className="rounded-2xl border hairline-light bg-white p-7 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-navy">
              {t.problem.scenariosTitle}
            </h3>

            <div
              role="tablist"
              aria-label={t.problem.scenariosTitle}
              className="mt-5 flex flex-wrap gap-2"
            >
              {(['pastry', 'gym', 'hotel'] as IndustryId[]).map((ind) => {
                const active = selectedIndustry === ind;
                return (
                  <button
                    key={ind}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectScenario(ind)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      active
                        ? 'border-navy bg-navy text-energy'
                        : 'border-navy/15 bg-light text-slate-700 hover:border-navy/40'
                    }`}
                  >
                    {t.problem.scenarios[ind].tab}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border hairline-light bg-light/80 p-6">
              <div className="font-display text-lg font-semibold text-navy">
                {t.problem.scenarios[selectedIndustry].headline}
              </div>
              <ul className="mt-4 space-y-3">
                {t.problem.scenarios[selectedIndustry].risks.map((risk) => (
                  <li key={risk} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Illustrative Outage Cost Calculator */}
          <div className="lg:col-span-6">
            <ElectricBorder
              color="#78F0B0"
              speed={0.95}
              chaos={0.16}
              borderRadius={20}
              displacement={36}
              glowOpacity={0.28}
            >
              <div className="rounded-[17px] border border-navy/15 bg-navy p-7 text-light">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-energy" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold">{t.problem.calc.title}</h3>
                  </div>
                  <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                    {t.problem.calc.badge}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs text-muted">
                    <span className="mb-1.5 block font-medium text-light/85">
                      {t.problem.calc.categoryLabel}
                    </span>
                    <select
                      value={selectedIndustry}
                      onChange={(e) => handleSelectScenario(e.target.value as IndustryId)}
                      className="w-full rounded-lg border border-light/15 bg-charcoal px-3 py-2 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                    >
                      <option value="pastry" className="bg-charcoal text-light">
                        {t.problem.scenarios.pastry.tab}
                      </option>
                      <option value="gym" className="bg-charcoal text-light">
                        {t.problem.scenarios.gym.tab}
                      </option>
                      <option value="hotel" className="bg-charcoal text-light">
                        {t.problem.scenarios.hotel.tab}
                      </option>
                    </select>
                  </label>

                  <label className="block text-xs text-muted">
                    <span className="mb-1.5 flex justify-between font-medium text-light/85">
                      <span>{t.problem.calc.durationLabel}</span>
                      <span className="font-mono text-energy tabular-nums">
                        {durationHours} {t.problem.calc.hoursUnit}
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={4}
                      step={0.5}
                      value={durationHours}
                      onChange={(e) => setDurationHours(Number(e.target.value))}
                      className="mt-2 w-full accent-[#B6F36B]"
                    />
                  </label>

                  <label className="block text-xs text-muted">
                    <span className="mb-1.5 block font-medium text-light/85">
                      {t.problem.calc.customersLabel}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={customers}
                      onChange={(e) => setCustomers(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-light/15 bg-charcoal px-3 py-2 font-mono text-sm text-light tabular-nums focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>

                  <label className="block text-xs text-muted">
                    <span className="mb-1.5 block font-medium text-light/85">
                      {t.problem.calc.ticketLabel}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={2000}
                      value={ticketDt}
                      onChange={(e) => setTicketDt(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-light/15 bg-charcoal px-3 py-2 font-mono text-sm text-light tabular-nums focus:outline-none focus:ring-2 focus:ring-energy"
                    />
                  </label>
                </div>

                <label className="mt-4 block text-xs text-muted">
                  <span className="mb-1.5 flex justify-between font-medium text-light/85">
                    <span>{t.problem.calc.spoilageLabel}</span>
                    <span className="font-mono text-mint tabular-nums">
                      {numFormat.format(spoilageDt)} {t.problem.calc.dtUnit}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1500}
                    step={20}
                    value={spoilageDt}
                    onChange={(e) => setSpoilageDt(Number(e.target.value))}
                    className="w-full accent-[#78F0B0]"
                  />
                </label>

                {/* Result Box */}
                <div className="mt-6 grid gap-4 rounded-xl border border-light/10 bg-charcoal p-5 sm:grid-cols-2">
                  <div>
                    <div className="text-xs text-muted">{t.problem.calc.resultLabel}</div>
                    <div className="mt-1 font-mono text-3xl font-bold text-energy tabular-nums">
                      ~{numFormat.format(singleOutageLoss)}{' '}
                      <span className="text-base font-medium text-light/80">
                        {t.problem.calc.dtUnit}
                      </span>
                    </div>
                  </div>
                  <div className="sm:border-l sm:border-light/10 sm:pl-4">
                    <div className="text-xs text-muted">{t.problem.calc.annualizedLabel}</div>
                    <div className="mt-1 font-mono text-2xl font-semibold text-mint tabular-nums">
                      ~{numFormat.format(annualizedLoss)}{' '}
                      <span className="text-sm font-normal text-light/80">
                        {t.problem.calc.dtUnit}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-muted">
                  {t.problem.calc.disclaimer}
                </p>

                <button
                  type="button"
                  onClick={() => onPrefillDemo(selectedIndustry, singleOutageLoss)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-energy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-mint cursor-pointer"
                >
                  <span>{t.problem.calc.prefillCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </ElectricBorder>
          </div>
        </div>
      </div>
    </section>
  );
}
