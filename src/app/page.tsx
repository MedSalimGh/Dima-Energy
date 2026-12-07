'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { IndustryId, OperatingModeId, PackageId } from '@/data/dimaData';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import ShowcaseAndFlowSection from '@/components/sections/ShowcaseAndFlowSection';
import PricingSection from '@/components/sections/PricingSection';
import IndustriesSection from '@/components/sections/IndustriesSection';
import ImpactSection from '@/components/sections/ImpactSection';
import PositioningSection from '@/components/sections/PositioningSection';
import BusinessModelSection from '@/components/sections/BusinessModelSection';
import MonitoringSection from '@/components/sections/MonitoringSection';
import PortalGatewaySection from '@/components/sections/PortalGatewaySection';
import FoundersAndDocsSection from '@/components/sections/FoundersAndDocsSection';
import ContactAndFooterSection from '@/components/sections/ContactAndFooterSection';
import PromoModal from '@/components/ui/PromoModal';
import DimaChatbot from '@/components/ui/DimaChatbot';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<string>('inverter');
  const [mode, setMode] = useState<OperatingModeId>('normal');
  const [promoOpen, setPromoOpen] = useState<boolean>(false);
  const [promoFromSignup, setPromoFromSignup] = useState<boolean>(false);
  const [discoveryRefreshCount, setDiscoveryRefreshCount] = useState<number>(0);

  const [prefillCategory, setPrefillCategory] = useState<IndustryId | undefined>(undefined);
  const [prefillPack, setPrefillPack] = useState<PackageId | undefined>(undefined);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  // Promo modal opens on Pilot Offer CTA clicks or after Contact Form sign-up submission,
  // keeping scroll-to-end auto-popup exclusively for DimaChatbot.

  // GSAP scroll reveals with reduced-motion safeguard
  useEffect(() => {
    if (!mainRef.current) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-gsap-card]');
        if (cards.length > 0) {
          gsap.from(cards, {
            opacity: 0,
            y: 20,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 84%',
              once: true,
            },
          });
        }
      }, mainRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrefillFromOutage = (category: IndustryId, estimatedLossDt: number) => {
    setPrefillCategory(category);
    setPrefillPack(category === 'hotel' ? 'intense' : 'pro');
    setPrefillNote(`Estimated single-outage exposure: ~${estimatedLossDt} DT`);
    scrollToContact();
  };

  const handleSelectPack = (packId: PackageId) => {
    setPrefillPack(packId);
    scrollToContact();
  };

  const handleSelectIndustry = (industry: IndustryId, packId: PackageId) => {
    setPrefillCategory(industry);
    setPrefillPack(packId);
    scrollToContact();
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-navy text-light">
      <Navbar
        onOpenPromo={() => {
          setPromoFromSignup(false);
          setPromoOpen(true);
        }}
        onRequestDemo={scrollToContact}
      />

      <main id="main-content">
        <HeroSection
          onRequestDemo={scrollToContact}
          activeHotspot={activeHotspot}
          onSelectHotspot={setActiveHotspot}
          mode={mode}
          onChangeMode={setMode}
        />

        <ProblemSection onPrefillDemo={handlePrefillFromOutage} />

        <ShowcaseAndFlowSection
          activeHotspot={activeHotspot}
          onSelectHotspot={setActiveHotspot}
          mode={mode}
          onChangeMode={setMode}
        />

        <PricingSection onSelectPack={handleSelectPack} />

        <IndustriesSection onSelectIndustryDemo={handleSelectIndustry} />

        <ImpactSection />

        <PositioningSection />

        <BusinessModelSection />

        <MonitoringSection
          mode={mode}
          onChangeMode={setMode}
          onRequestDemo={scrollToContact}
        />

        <PortalGatewaySection />

        <FoundersAndDocsSection />

        <ContactAndFooterSection
          prefillCategory={prefillCategory}
          prefillPack={prefillPack}
          prefillNote={prefillNote}
          onFormSuccess={() => {
            setPromoFromSignup(true);
            setPromoOpen(true);
            setDiscoveryRefreshCount((c) => c + 1);
          }}
          onOpenPromo={() => {
            setPromoFromSignup(false);
            setPromoOpen(true);
          }}
        />
      </main>

      <PromoModal
        open={promoOpen}
        fromSignup={promoFromSignup}
        onClose={() => setPromoOpen(false)}
        onClaimAndScroll={() => {
          setPromoOpen(false);
          scrollToContact();
        }}
      />

      <DimaChatbot externalTriggerCount={discoveryRefreshCount} />
    </div>
  );
}
