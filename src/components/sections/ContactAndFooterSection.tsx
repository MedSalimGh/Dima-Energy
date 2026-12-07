'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Mail, MessageCircle, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { PACKAGES, SFAX_CORRIDORS, type IndustryId, type PackageId } from '@/data/dimaData';
import ElectricBorder from '@/components/ui/ElectricBorder';
import DimaLogo from '@/components/ui/DimaLogo';

interface ContactAndFooterSectionProps {
  prefillCategory?: IndustryId;
  prefillPack?: PackageId;
  prefillNote?: string;
  onFormSuccess: () => void;
  onOpenPromo: () => void;
}

export default function ContactAndFooterSection({
  prefillCategory,
  prefillPack,
  prefillNote,
  onFormSuccess,
  onOpenPromo,
}: ContactAndFooterSectionProps) {
  const { t, locale } = useLocale();
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<IndustryId>(prefillCategory ?? 'pastry');
  const [corridor, setCorridor] = useState<string>(SFAX_CORRIDORS[0]);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredPack, setPreferredPack] = useState<PackageId>(prefillPack ?? 'pro');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillCategory) setCategory(prefillCategory);
  }, [prefillCategory]);

  useEffect(() => {
    if (prefillPack) setPreferredPack(prefillPack);
  }, [prefillPack]);

  useEffect(() => {
    if (prefillNote) setMessage(prefillNote);
  }, [prefillNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/discovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          source: 'contact-form',
          businessType: t.problem.scenarios[category].tab,
          mainProblem: message || 'Demo & critical-circuit audit inquiry',
          currentAlternative: 'Demo request inquiry',
          monthlyBudgetDt: preferredPack.toUpperCase(),
          recommendedPack: preferredPack,
          contactName: name,
          businessName,
          contactInfo: `${email} | ${phone}`,
          notes: `Zone: ${corridor}`,
        }),
      });
    } catch {
      // Prototype fallback: keep simulated confirmation active even if disk write fails
    }
    setSubmitted(true);
    onFormSuccess();
  };

  return (
    <>
      <section
        id="contact"
        className="blueprint-grid-dark border-b hairline-dark bg-navy py-20 text-light lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info & Pilot Offer Card */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-energy">
                  {t.contact.eyebrow}
                </div>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  {t.contact.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-light/75">
                  {t.contact.subhead}
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-light/12 bg-charcoal p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-energy" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[11px] text-muted">{t.contact.locationLabel}</div>
                    <div className="text-sm font-semibold text-light">{t.contact.locationValue}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-light/10 pt-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[11px] text-muted">{t.contact.emailLabel}</div>
                    <div className="font-mono text-sm text-light">{t.contact.emailValue}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-light/10 pt-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[11px] text-muted">{t.contact.whatsappLabel}</div>
                    <div className="font-mono text-sm text-light">{t.contact.whatsappValue}</div>
                  </div>
                </div>
              </div>

              {/* Pilot Incentive Callout */}
              <div className="rounded-2xl border border-mint/35 bg-[#0C1D20] p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-mint">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.promoHighlightTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-light/85">
                  {t.contact.promoHighlightBody}
                </p>
                <button
                  type="button"
                  onClick={onOpenPromo}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-4 py-2 font-mono text-xs font-semibold text-mint transition-colors hover:bg-mint hover:text-navy cursor-pointer"
                >
                  <span>{t.contact.openPromoBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Interactive Contact & Demo Request Form */}
            <div className="lg:col-span-7">
              <ElectricBorder
                color="#B6F36B"
                speed={0.95}
                chaos={0.16}
                borderRadius={22}
                displacement={34}
                glowOpacity={0.28}
              >
                <div className="rounded-[21px] border border-light/15 bg-charcoal p-6 sm:p-9">
                  {submitted ? (
                    <div aria-live="polite" className="space-y-5 py-6 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-energy/40 bg-energy/15 text-energy">
                        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-light">
                        {t.contact.form.successTitle}
                      </h3>
                      <p className="mx-auto max-w-lg text-sm leading-relaxed text-light/80">
                        {t.contact.form.successBody}
                      </p>
                      <div className="mx-auto max-w-md rounded-xl border border-light/10 bg-navy p-4 text-left font-mono text-xs text-muted">
                        <div>
                          <span className="text-mint">{locale === 'fr' ? 'Contact :' : 'Lead:'}</span>{' '}
                          {name || '—'} · {businessName || '—'}
                        </div>
                        <div className="mt-1">
                          <span className="text-mint">{locale === 'fr' ? 'Zone :' : 'Zone:'}</span>{' '}
                          {corridor} ·{' '}
                          <span className="text-energy">{preferredPack.toUpperCase()}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-muted">{t.contact.form.prototypeDisclaimer}</p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex items-center gap-2 rounded-xl border border-light/20 bg-navy px-5 py-2.5 text-xs font-semibold text-light hover:border-energy cursor-pointer"
                      >
                        {t.contact.form.resetBtn}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.name} *
                          </span>
                          <input
                            type="text"
                            name="name"
                            required
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t.contact.form.namePlaceholder}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                          />
                        </label>

                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.businessName} *
                          </span>
                          <input
                            type="text"
                            name="organization"
                            required
                            autoComplete="organization"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder={t.contact.form.businessPlaceholder}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                          />
                        </label>

                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.category}
                          </span>
                          <select
                            name="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value as IndustryId)}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                          >
                            <option value="pastry" className="bg-navy text-light">
                              {t.problem.scenarios.pastry.tab}
                            </option>
                            <option value="gym" className="bg-navy text-light">
                              {t.problem.scenarios.gym.tab}
                            </option>
                            <option value="hotel" className="bg-navy text-light">
                              {t.problem.scenarios.hotel.tab}
                            </option>
                          </select>
                        </label>

                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.corridor}
                          </span>
                          <select
                            name="corridor"
                            value={corridor}
                            onChange={(e) => setCorridor(e.target.value)}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                          >
                            {SFAX_CORRIDORS.map((c) => (
                              <option key={c} value={`Sfax — ${c}`} className="bg-navy text-light">
                                Sfax — {c}
                              </option>
                            ))}
                            <option value="Sousse / Monastir" className="bg-navy text-light">
                              Sousse / Monastir (Phase 2)
                            </option>
                            <option value="Greater Tunis" className="bg-navy text-light">
                              Greater Tunis (Phase 3)
                            </option>
                          </select>
                        </label>

                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.email} *
                          </span>
                          <input
                            type="email"
                            name="email"
                            required
                            autoComplete="email"
                            spellCheck={false}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t.contact.form.emailPlaceholder}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                          />
                        </label>

                        <label className="block text-xs">
                          <span className="mb-1.5 block font-medium text-light">
                            {t.contact.form.phone} *
                          </span>
                          <input
                            type="tel"
                            name="tel"
                            required
                            autoComplete="tel"
                            inputMode="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder={t.contact.form.phonePlaceholder}
                            className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                          />
                        </label>
                      </div>

                      <label className="block text-xs">
                        <span className="mb-1.5 block font-medium text-light">
                          {t.contact.form.preferredPack}
                        </span>
                        <select
                          name="preferredPack"
                          value={preferredPack}
                          onChange={(e) => setPreferredPack(e.target.value as PackageId)}
                          className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light focus:outline-none focus:ring-2 focus:ring-energy"
                        >
                          {PACKAGES.map((p) => (
                            <option key={p.id} value={p.id} className="bg-navy text-light">
                              {t.pricing.tiers[p.id].name} — {p.monthlyDt}{' '}
                              {locale === 'fr' ? 'DT/mois' : 'DT/mo'}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block text-xs">
                        <span className="mb-1.5 block font-medium text-light">
                          {t.contact.form.message}
                        </span>
                        <textarea
                          name="message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={t.contact.form.messagePlaceholder}
                          className="w-full rounded-xl border border-light/15 bg-navy px-3.5 py-2.5 text-sm text-light placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-energy"
                        />
                      </label>

                      <div className="pt-2">
                        <ElectricBorder
                          color="#78F0B0"
                          speed={1.05}
                          chaos={0.15}
                          borderRadius={9999}
                          displacement={24}
                          glowOpacity={0.26}
                        >
                          <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#091423] px-6 py-3.5 text-sm font-bold tracking-wider text-mint uppercase transition-colors hover:bg-energy hover:text-navy cursor-pointer"
                          >
                            <span>{t.contact.form.submitBtn}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </ElectricBorder>
                      </div>

                      <p className="text-[11px] leading-relaxed text-muted">
                        {t.contact.form.prototypeDisclaimer}
                      </p>
                    </form>
                  )}
                </div>
              </ElectricBorder>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050C16] py-12 text-light">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
          <div>
            <DimaLogo size="sm" showTag />
            <p className="mt-2 text-xs text-muted">{t.footer.tagline}</p>
            <p className="mt-2 max-w-2xl text-[11px] leading-relaxed text-muted/80">
              {t.footer.academicNote}
            </p>
          </div>
          <div className="font-mono text-xs text-muted">{t.footer.rights}</div>
        </div>
      </footer>
    </>
  );
}
