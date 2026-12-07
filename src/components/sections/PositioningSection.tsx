'use client';

import React, { useState } from 'react';
import { ShieldCheck, Check, XCircle } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { COMPETITORS, type CompetitorId } from '@/data/dimaData';

export default function PositioningSection() {
  const { t, locale } = useLocale();
  const [selected, setSelected] = useState<CompetitorId>('dimaenergy');
  const activeCopy = t.positioning.competitors[selected];

  return (
    <section
      id="positioning"
      className="blueprint-grid-dark border-b hairline-dark bg-navy py-20 text-light lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-energy">
              {t.positioning.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.positioning.headline}
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-light/75">{t.positioning.subhead}</p>
            <div className="inline-block rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-200">
              {t.positioning.hypothesisTag}
            </div>
          </div>
        </div>

        {/* Interactive 2D Quadrant + Battlecard Detail Drawer */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* 2x2 Quadrant Matrix */}
          <div className="rounded-2xl border border-light/12 bg-charcoal p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-muted">
              <span>{t.positioning.clickPrompt}</span>
              <span className="text-energy">
                {locale === 'fr'
                  ? 'DimaEnergy = Haute Continuité / Faible CAPEX'
                  : 'DimaEnergy = High Continuity / Low CAPEX'}
              </span>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-xl border border-light/15 bg-navy/90 sm:aspect-[16/11]">
              {/* Axes */}
              <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-light/15" />
              <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-light/15" />

              {/* Highlighted Target Quadrant */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-1/2 w-1/2 bg-energy/[0.04]"
              />

              {/* Axis Labels */}
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded bg-navy/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mint">
                {t.positioning.axisYHigh}
              </div>
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-navy/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {t.positioning.axisYLow}
              </div>
              <div className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 rounded bg-navy/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mint">
                {t.positioning.axisXLow}
              </div>
              <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded bg-navy/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {t.positioning.axisXHigh}
              </div>

              {/* Solution Nodes */}
              {COMPETITORS.map((node) => {
                const isSelected = selected === node.id;
                const copy = t.positioning.competitors[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelected(node.id)}
                    style={{
                      left: `${node.xInvestment}%`,
                      bottom: `${node.yContinuity}%`,
                    }}
                    className={`group absolute -translate-x-1/2 translate-y-1/2 flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy rounded-lg p-1 cursor-pointer transition-transform ${
                      isSelected ? 'z-20 scale-105' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center rounded-full border transition-colors ${
                        node.isDima
                          ? 'h-5 w-5 border-energy bg-energy shadow-[0_0_16px_rgba(182,243,107,0.5)]'
                          : isSelected
                            ? 'h-4 w-4 border-mint bg-mint'
                            : 'h-3.5 w-3.5 border-light/60 bg-slate group-hover:border-energy'
                      }`}
                    />
                    <span
                      className={`whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[10px] sm:text-[11px] ${
                        node.isDima
                          ? 'border-energy bg-energy font-bold text-navy'
                          : isSelected
                            ? 'border-mint bg-slate font-semibold text-mint'
                            : 'border-light/15 bg-charcoal/95 text-light/85'
                      }`}
                    >
                      {copy.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Battlecard Comparison Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-light/15 bg-charcoal p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3 border-b hairline-dark pb-4">
                <div>
                  <span className="font-mono text-[11px] text-energy">{activeCopy.examples}</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-light">
                    {activeCopy.name}
                  </h3>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2 border-b border-light/10 pb-2.5">
                  <dt className="font-mono text-muted">{t.positioning.fields.investment}</dt>
                  <dd className="col-span-2 font-medium text-light">{activeCopy.investment}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-light/10 pb-2.5">
                  <dt className="font-mono text-muted">{t.positioning.fields.continuity}</dt>
                  <dd className="col-span-2 font-medium text-light">{activeCopy.continuity}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-light/10 pb-2.5">
                  <dt className="font-mono text-muted">{t.positioning.fields.autonomy}</dt>
                  <dd className="col-span-2 text-light/85">{activeCopy.autonomy}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-light/10 pb-2.5">
                  <dt className="font-mono text-muted">{t.positioning.fields.noiseOps}</dt>
                  <dd className="col-span-2 text-light/85">{activeCopy.noiseOps}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-light/10 pb-2.5">
                  <dt className="font-mono text-muted">{t.positioning.fields.maintenance}</dt>
                  <dd className="col-span-2 text-light/85">{activeCopy.maintenance}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <dt className="font-mono text-muted">{t.positioning.fields.ownership}</dt>
                  <dd className="col-span-2 text-light/85">{activeCopy.ownership}</dd>
                </div>
              </dl>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-mint/20 bg-navy p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase text-mint">
                    {t.positioning.fields.pros}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-light/85">
                    {activeCopy.pros.map((p) => (
                      <li key={p} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-red-400/20 bg-navy p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase text-red-300">
                    {t.positioning.fields.limits}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-light/80">
                    {activeCopy.limits.map((lim) => (
                      <li key={lim} className="flex items-start gap-1.5">
                        <XCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300"
                          aria-hidden="true"
                        />
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Differentiation + Strategic Trade-Offs */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-energy/30 bg-slate p-7 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs text-energy">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t.positioning.diffTitle}</span>
            </div>
            <blockquote className="mt-3 font-display text-xl font-semibold text-light sm:text-2xl">
              {t.positioning.diffQuote}
            </blockquote>
            <ul className="mt-5 space-y-2.5 text-sm text-light/85">
              {t.positioning.diffPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-energy" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-light/12 bg-charcoal p-7 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-light">
              {t.positioning.tradeoffsTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {t.positioning.tradeoffs.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
