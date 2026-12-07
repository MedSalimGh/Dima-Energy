'use client';

import React from 'react';
import Link from 'next/link';
import {
  Download,
  ExternalLink,
  MapPin,
  FileText,
  GraduationCap,
  Check,
  BookOpen,
  Film,
  Shield,
} from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import { INSTITUTIONAL_SOURCES, SFAX_CORRIDORS } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';

export default function FoundersAndDocsSection() {
  const { t, locale } = useLocale();
  const sourceById = Object.fromEntries(INSTITUTIONAL_SOURCES.map((s) => [s.id, s]));

  return (
    <>
      {/* PART 9 — FOUNDERS & ENTREPRENEURIAL STORY */}
      <section
        id="about"
        className="blueprint-grid-light border-b hairline-light bg-light py-20 text-navy lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
                {t.founders.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
                {t.founders.headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.founders.subhead}
              </p>
            </div>
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 font-mono text-xs font-medium text-navy">
              <GraduationCap className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>{t.founders.projectBadge}</span>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {t.founders.cards.map((founder) => (
              <div
                key={founder.name}
                className="flex flex-col justify-between rounded-2xl border hairline-light bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-4">
                    {/* Elegant abstract geometric portrait placeholder */}
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-navy/15 bg-navy text-energy">
                      <svg
                        viewBox="0 0 80 80"
                        className="absolute inset-0 h-full w-full opacity-25"
                        aria-hidden="true"
                      >
                        <circle cx="62" cy="18" r="24" stroke="#B6F36B" strokeWidth="1" fill="none" />
                        <path d="M0 64 L80 28" stroke="#78F0B0" strokeWidth="1" />
                      </svg>
                      <span className="relative font-display text-2xl font-bold tracking-tight">
                        {founder.initials}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold text-navy">
                        {founder.name}
                      </h3>
                      <div className="font-mono text-xs font-semibold text-forest">
                        {founder.role} · {founder.academic}
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">{founder.bio}</p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {founder.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-lg border hairline-light bg-light/70 px-3 py-2 text-xs font-medium text-navy"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Shared Statement */}
          <div className="mt-10 rounded-2xl border border-navy/15 bg-navy p-8 text-light sm:p-10">
            <div className="font-mono text-xs uppercase tracking-widest text-energy">
              {t.founders.statementLabel}
            </div>
            <blockquote className="mt-4 font-display text-xl leading-relaxed font-medium text-light sm:text-2xl">
              {t.founders.statementQuote}
            </blockquote>
          </div>
        </div>
      </section>

      {/* PART 10 — DOCUMENTATION & LEAN CANVAS DOWNLOAD */}
      <section className="blueprint-grid-dark border-b hairline-dark bg-navy py-20 text-light lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-energy">
                {t.documentation.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                {t.documentation.headline}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted lg:col-span-5">
              {t.documentation.subhead}
            </p>
          </div>

          <div id="promo-film" className="mt-12">
            <ElectricBorder
              color="#78F0B0"
              speed={0.95}
              chaos={0.14}
              borderRadius={22}
              displacement={30}
              glowOpacity={0.26}
            >
              <div className="grid gap-6 overflow-hidden rounded-[21px] border border-light/15 bg-charcoal p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-light/15 bg-[#050C16]">
                    <video
                      src="/videos/dimaEnergy-promotional-video.mp4"
                      controls
                      playsInline
                      preload="metadata"
                      className="aspect-video w-full bg-[#050C16] object-contain"
                    >
                      Your browser does not support HTML5 video.
                    </video>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5 lg:pl-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[11px] font-semibold text-mint">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.documentation.promoFilm.badge}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-light sm:text-3xl">
                    {t.documentation.promoFilm.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-light/80">
                    {t.documentation.promoFilm.description}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href="/videos/dimaEnergy-promotional-video.mp4"
                      download="DimaEnergy-Promotional-Video.mp4"
                      className="inline-flex items-center gap-2 rounded-xl bg-energy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-mint"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{t.documentation.promoFilm.downloadBtn}</span>
                    </a>
                    <Link
                      href="/portal"
                      className="inline-flex items-center gap-2 rounded-xl border border-mint/35 bg-navy px-4 py-2.5 text-sm font-medium text-mint transition-colors hover:border-mint"
                    >
                      <Shield className="h-4 w-4" aria-hidden="true" />
                      <span>{portalCopy[locale].gateway.openPortalCta}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </ElectricBorder>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Real PDF Preview Card */}
            <div className="lg:col-span-7">
              <ElectricBorder
                color="#B6F36B"
                speed={0.9}
                chaos={0.15}
                borderRadius={20}
                displacement={34}
                glowOpacity={0.26}
              >
                <div className="overflow-hidden rounded-[19px] border border-light/15 bg-charcoal">
                  <div className="border-b hairline-dark bg-[#0A1422] p-4">
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-light/10 bg-white">
                      <img
                        src="/images/lean-canvas-preview.png"
                        alt={t.documentation.docTitle}
                        width={1489}
                        height={1052}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-mint">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>{t.documentation.docSector}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-light">
                      {t.documentation.docTitle}
                    </h3>
                    <div className="mt-1 font-mono text-xs text-muted">
                      {t.documentation.docFounders}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-light/80">
                      {t.documentation.docDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href="/docs/dimaenergy-lean-canvas.pdf"
                        download="DimaEnergy-Lean-Canvas.pdf"
                        className="inline-flex items-center gap-2 rounded-xl bg-energy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-mint"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{t.documentation.downloadBtn}</span>
                      </a>
                      <a
                        href="/docs/dimaenergy-lean-canvas.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-light/20 bg-navy px-5 py-3 text-sm font-medium text-light transition-colors hover:border-mint"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>{t.documentation.viewBtn}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ElectricBorder>
            </div>

            {/* Structured Documentation Summary */}
            <div className="flex flex-col justify-between rounded-2xl border border-light/12 bg-charcoal p-7 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-mint">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{t.documentation.summaryTitle}</span>
                </div>
                <div className="mt-6 space-y-5">
                  {t.documentation.summaryItems.map((item) => (
                    <div key={item.title} className="border-b border-light/10 pb-4 last:border-b-0">
                      <h4 className="font-display text-base font-semibold text-light">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 11 — TUNISIAN MARKET & REGIONAL EXPANSION MAP */}
      <section className="border-b hairline-dark bg-charcoal py-20 text-light lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-mint">
                {t.tunisia.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                {t.tunisia.headline}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted lg:col-span-5">
              {t.tunisia.subhead}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Stylised Tunisia Eastern Coastal Corridor Map */}
            <div className="rounded-2xl border border-light/12 bg-navy p-6 sm:p-8 lg:col-span-6">
              <svg
                viewBox="0 0 460 360"
                className="h-auto w-full"
                fill="none"
                role="img"
                aria-label="DimaEnergy regional expansion path from Sfax to Sousse, Monastir, and Greater Tunis"
              >
                {/* Abstract coastal contour */}
                <path
                  d="M170 28 C210 30, 238 56, 226 98 C214 140, 250 165, 258 192 C266 220, 224 252, 234 290 C240 318, 286 336, 304 348"
                  stroke="#223244"
                  strokeWidth="2.5"
                />
                {/* Expansion arcs */}
                <path
                  d="M236 244 Q 205 205, 232 152 Q 218 102, 200 58"
                  stroke="#B6F36B"
                  strokeWidth="2.5"
                  className="animate-energy-flow"
                />
                {/* Greater Tunis Node */}
                <circle cx="200" cy="58" r="10" fill="#162231" stroke="#89949C" strokeWidth="2" />
                <text x="220" y="62" fill="#F5F7F4" fontSize="13" fontFamily="sans-serif" fontWeight="600">
                  {t.tunisia.phases[2]?.region} (Phase 3)
                </text>
                {/* Sousse / Monastir Node */}
                <circle cx="232" cy="152" r="12" fill="#162231" stroke="#78F0B0" strokeWidth="2" />
                <text x="252" y="156" fill="#78F0B0" fontSize="13" fontFamily="sans-serif" fontWeight="600">
                  {t.tunisia.phases[1]?.region} (Phase 2)
                </text>
                {/* Sfax Beachhead Node */}
                <circle cx="236" cy="244" r="24" fill="#B6F36B" fillOpacity="0.16" />
                <circle cx="236" cy="244" r="10" fill="#B6F36B" />
                <text x="260" y="242" fill="#B6F36B" fontSize="15" fontFamily="sans-serif" fontWeight="700">
                  {t.tunisia.phases[0]?.region} · {t.tunisia.phases[0]?.phase}
                </text>
                <text x="260" y="260" fill="#89949C" fontSize="11" fontFamily="monospace">
                  {t.tunisia.corridorsTitle}
                </text>
              </svg>

              <div className="mt-4 border-t hairline-dark pt-4">
                <div className="font-mono text-xs text-mint">{t.tunisia.corridorsTitle}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SFAX_CORRIDORS.map((zone) => (
                    <span
                      key={zone}
                      className="inline-flex items-center gap-1.5 rounded-full border border-energy/30 bg-slate px-3 py-1 font-mono text-xs text-light"
                    >
                      <MapPin className="h-3 w-3 text-energy" aria-hidden="true" />
                      <span>{zone}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Phases Cards */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
              {t.tunisia.phases.map((p, idx) => (
                <div
                  key={p.region}
                  className={`rounded-2xl border p-6 ${
                    idx === 0
                      ? 'border-energy/50 bg-navy'
                      : 'border-light/10 bg-navy/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-energy">{p.phase}</span>
                    <span className="rounded bg-slate px-2 py-0.5 font-mono text-[10px] text-mint">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-light">{p.region}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
                </div>
              ))}
              <p className="rounded-xl border border-light/10 bg-navy/50 p-4 text-xs leading-relaxed text-muted">
                {t.tunisia.prescriberNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PART 12 — RESEARCH, REFERENCES & TRANSPARENCY */}
      <section className="border-b hairline-light bg-light py-16 text-navy lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-forest">
              {t.sources.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-navy sm:text-4xl">
              {t.sources.headline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.sources.subhead}</p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.sources.groups.map((grp) => (
              <div
                key={grp.topic}
                className="rounded-2xl border hairline-light bg-white p-5"
              >
                <h3 className="font-display text-sm font-bold text-navy">{grp.topic}</h3>
                <ul className="mt-3 space-y-3">
                  {grp.sourceIds.map((id) => {
                    const src = sourceById[id];
                    if (!src) return null;
                    return (
                      <li key={id} className="border-t hairline-light pt-2.5 text-xs">
                        <div className="font-semibold text-navy">{src.organization}</div>
                        <div className="font-mono text-[10px] text-slate-500">{src.dateLabel}</div>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-forest hover:underline"
                        >
                          <span>{t.sources.openLink}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
