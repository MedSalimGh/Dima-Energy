'use client';

import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import type { IndustryId, PackageId } from '@/data/dimaData';
import IndustryIllustration from '@/components/visuals/IndustryIllustration';

interface IndustriesSectionProps {
  onSelectIndustryDemo: (industry: IndustryId, pack: PackageId) => void;
}

export default function IndustriesSection({ onSelectIndustryDemo }: IndustriesSectionProps) {
  const { t } = useLocale();
  const order: IndustryId[] = ['pastry', 'gym', 'hotel'];

  return (
    <section className="border-b hairline-dark bg-charcoal py-20 text-light lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-mint">
              {t.industries.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.industries.headline}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {t.industries.subhead}
          </p>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[11px] text-amber-200">
          {t.industries.prospectiveBadge}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {order.map((ind) => {
            const card = t.industries.cards[ind];
            const accentClass =
              ind === 'pastry'
                ? 'border-energy/35 text-energy'
                : ind === 'gym'
                  ? 'border-mint/35 text-mint'
                  : 'border-light/25 text-light';

            return (
              <article
                key={ind}
                className="flex flex-col overflow-hidden rounded-2xl border border-light/12 bg-navy"
              >
                {/* Custom Architectural Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b hairline-dark">
                  <IndustryIllustration industry={ind} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div
                      className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${accentClass}`}
                    >
                      {card.accentLabel}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-light">
                      {card.title}
                    </h3>

                    {/* Prospective Early Adopter Badge */}
                    <div className="mt-3 flex items-center gap-2 rounded-lg border border-light/10 bg-charcoal px-3 py-2 text-xs">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-energy" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-light">{card.prospectName}</span>
                        <span className="ml-2 font-mono text-[10px] text-muted">
                          ({card.prospectZone})
                        </span>
                      </div>
                    </div>

                    {/* 6-Part JTBD Before / After */}
                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <p className="text-muted">{card.jtbdBefore}</p>
                      <p className="text-light/90">{card.jtbdAfter}</p>
                    </div>

                    <div className="mt-5 rounded-xl border border-light/10 bg-charcoal p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {t.industries.sampleConfigLabel}
                      </div>
                      <div className="mt-1 text-xs font-medium text-light">{card.equipment}</div>
                      <div className="mt-2 font-mono text-xs font-semibold text-energy">
                        {card.recommendedPack}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectIndustryDemo(ind, card.recommendedPackId)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-energy/40 bg-energy/10 px-4 py-3 text-sm font-semibold text-energy transition-colors hover:bg-energy hover:text-navy cursor-pointer"
                  >
                    <span>{t.industries.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
