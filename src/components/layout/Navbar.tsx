'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, Sparkles, Shield } from 'lucide-react';
import { useLocale } from '@/i18n/LocaleContext';
import { portalCopy } from '@/i18n/portalCopy';
import ElectricBorder from '@/components/ui/ElectricBorder';
import DimaLogo from '@/components/ui/DimaLogo';

interface NavbarProps {
  onOpenPromo: () => void;
  onRequestDemo: () => void;
}

const SECTION_IDS = [
  'home',
  'solution',
  'technology',
  'pricing',
  'impact',
  'positioning',
  'about',
  'contact',
] as const;

export default function Navbar({ onOpenPromo, onRequestDemo }: NavbarProps) {
  const { locale, setLocale, t } = useLocale();
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'solution', label: t.nav.solution },
    { id: 'technology', label: t.nav.technology },
    { id: 'impact', label: t.nav.impact },
    { id: 'positioning', label: t.nav.positioning },
    { id: 'pricing', label: t.nav.pricing },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b hairline-dark bg-navy/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-4 px-5 md:px-10">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy rounded-lg py-1"
        >
          <DimaLogo size="sm" />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 text-[13px] font-medium xl:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy rounded ${
                  isActive ? 'text-energy' : 'text-muted hover:text-light'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-energy" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Live Portal Gateway Link */}
          <div className="hidden md:block">
            <ElectricBorder
              color="#B6F36B"
              speed={0.9}
              chaos={0.12}
              borderRadius={9}
              displacement={14}
              glowOpacity={0.2}
            >
              <Link
                href="/portal"
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#091423] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wide text-energy transition-colors hover:bg-[#102136]"
              >
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{portalCopy[locale].navPill}</span>
              </Link>
            </ElectricBorder>
          </div>

          {/* Early-adopter offer button */}
          <button
            type="button"
            onClick={onOpenPromo}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-mint/30 bg-slate/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-mint transition-colors hover:border-mint hover:bg-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.pilotOfferBadge}</span>
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-lg border border-light/15 bg-charcoal p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                locale === 'en' ? 'bg-light text-navy font-semibold' : 'text-muted hover:text-light'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('fr')}
              className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                locale === 'fr' ? 'bg-light text-navy font-semibold' : 'text-muted hover:text-light'
              }`}
            >
              FR
            </button>
          </div>

          {/* Primary CTA wrapped in ElectricBorder (screenshot dark pill style) */}
          <div className="hidden md:block">
            <ElectricBorder
              color="#B6F36B"
              speed={1.05}
              chaos={0.16}
              borderRadius={9999}
              displacement={26}
              glowOpacity={0.28}
            >
              <button
                type="button"
                onClick={onRequestDemo}
                className="inline-flex items-center gap-2 rounded-full bg-[#091423] px-5 py-2 text-xs font-bold uppercase tracking-wider text-energy transition-colors hover:bg-[#102033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
              >
                <span>{t.nav.requestDemo}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </ElectricBorder>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-light/15 bg-charcoal text-light xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t hairline-dark bg-navy/95 px-6 py-6 xl:hidden">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeId === item.id
                    ? 'border-energy/40 bg-slate text-energy'
                    : 'border-light/10 bg-charcoal/70 text-light/85 hover:text-light'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-energy/50 bg-[#091423] px-4 py-3 text-sm font-semibold text-energy"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>{portalCopy[locale].navPill}</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestDemo();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-energy px-4 py-3 text-sm font-semibold text-navy cursor-pointer"
            >
              <span>{t.nav.requestDemo}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPromo();
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-mint/30 bg-slate px-4 py-3 text-sm font-medium text-mint cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.pilotOfferBadge}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
