'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Zap, FileText, Cpu, UserPlus } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import ElectricBorder from '@/components/ui/ElectricBorder';

export default function PortalGatewaySection() {
  const { locale } = useLocale();
  const copy = portalCopy[locale].gateway;
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/me', { credentials: 'include', cache: 'no-store' })
      .then((res) => {
        if (active) setBackendOnline(res.ok);
      })
      .catch(() => {
        if (active) setBackendOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const icons = [Cpu, Zap, FileText];

  return (
    <section
      id="portal-gateway"
      className="blueprint-grid-dark border-b hairline-dark bg-navy py-20 text-light lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-light/15 bg-charcoal px-3 py-1 font-mono text-[11px]">
              <span
                className={`h-2 w-2 rounded-full ${backendOnline === true
                  ? 'bg-energy animate-pulse'
                  : backendOnline === false
                    ? 'bg-amber-400'
                    : 'bg-muted'
                  }`}
                aria-hidden="true"
              />
              <span className={backendOnline ? 'text-energy' : 'text-mint'}>
                {backendOnline === false ? copy.statusOffline : copy.statusOnline}
              </span>
            </div>

            <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-energy">
              {copy.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {copy.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-light/75">{copy.subhead}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <ElectricBorder
              color="#B6F36B"
              speed={1.05}
              chaos={0.17}
              borderRadius={9999}
              displacement={28}
              glowOpacity={0.28}
            >
              <Link
                href="/portal"
                className="inline-flex items-center gap-2 rounded-full bg-[#091423] px-6 py-3.5 text-sm font-bold tracking-wide text-energy uppercase transition-colors hover:bg-[#102136]"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>{copy.openPortalCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ElectricBorder>

            <Link
              href="/portal?mode=signup"
              className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-charcoal px-5 py-3.5 text-xs font-bold tracking-wide text-mint uppercase transition-colors hover:border-mint hover:bg-slate"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>{copy.createAccountCta}</span>
            </Link>
          </div>
        </div>

        {/* 3 Full-Stack Capabilities */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {copy.featuresList.map((feat, i) => {
            const Icon = icons[i] ?? Cpu;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-light/10 bg-charcoal/90 p-6"
              >
                <Icon className="h-5 w-5 text-energy" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-semibold text-light">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{feat.detail}</p>
              </div>
            );
          })}
        </div>

        {/* 4 Instant 1-Click Portal Entry Cards */}
        <div className="mt-12">
          <div className="mb-5 font-mono text-xs uppercase tracking-widest text-mint">
            {copy.demoAccountsTitle}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.accounts.map((acc) => {
              const isAdmin = acc.role === 'Admin';
              const card = (
                <Link
                  href={`/portal?demo=${acc.key}`}
                  className={`group flex h-full flex-col justify-between rounded-[19px] border p-5 transition-colors ${isAdmin
                    ? 'border-energy/45 bg-[#0A1829] hover:border-energy'
                    : 'border-light/12 bg-charcoal hover:border-mint/50'
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${isAdmin
                          ? 'bg-energy text-navy'
                          : 'border border-mint/35 bg-mint/10 text-mint'
                          }`}
                      >
                        {acc.role}
                      </span>
                      <Shield
                        className={`h-4 w-4 ${isAdmin ? 'text-energy' : 'text-muted'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-3 font-display text-lg font-semibold text-light group-hover:text-energy transition-colors">
                      {acc.name}
                    </h4>
                    <div className="mt-1 font-mono text-[11px] text-mint">{acc.pack}</div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{acc.detail}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-light/10 pt-3 font-mono text-[11px] text-energy">
                    <span>{acc.email}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );

              if (isAdmin) {
                return (
                  <ElectricBorder
                    key={acc.key}
                    color="#B6F36B"
                    speed={0.9}
                    chaos={0.14}
                    borderRadius={20}
                    displacement={24}
                    glowOpacity={0.22}
                  >
                    {card}
                  </ElectricBorder>
                );
              }

              return <div key={acc.key}>{card}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

