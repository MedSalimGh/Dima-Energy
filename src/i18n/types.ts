import type { CompetitorId, IndustryId, OperatingModeId, PackageId } from '@/data/dimaData';

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    solution: string;
    technology: string;
    impact: string;
    positioning: string;
    pricing: string;
    about: string;
    contact: string;
    requestDemo: string;
    pilotOfferBadge: string;
  };
  hero: {
    badge: string;
    headlineStart: string;
    headlineAccent: string;
    subtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustStrip: { label: string; sub: string }[];
    assumptionNote: string;
    renderBadge: string;
    explodeToggle: string;
    assembleToggle: string;
  };
  problem: {
    eyebrow: string;
    headline: string;
    subhead: string;
    threePains: { title: string; detail: string }[];
    scenariosTitle: string;
    scenarios: Record<
      IndustryId,
      {
        tab: string;
        headline: string;
        risks: string[];
        defaultCustomers: number;
        defaultTicketDt: number;
        defaultSpoilageDt: number;
      }
    >;
    calc: {
      title: string;
      badge: string;
      categoryLabel: string;
      customersLabel: string;
      ticketLabel: string;
      durationLabel: string;
      spoilageLabel: string;
      hoursUnit: string;
      dtUnit: string;
      resultLabel: string;
      annualizedLabel: string;
      disclaimer: string;
      prefillCta: string;
    };
  };
  showcase: {
    eyebrow: string;
    headline: string;
    subhead: string;
    hotspotsTitle: string;
    hotspots: Record<
      string,
      {
        code: string;
        title: string;
        summary: string;
        spec: string;
      }
    >;
    cycleTitle: string;
    modes: Record<
      OperatingModeId,
      {
        label: string;
        badge: string;
        title: string;
        description: string;
        flowNote: string;
      }
    >;
  };
  howItWorks: {
    eyebrow: string;
    headline: string;
    subhead: string;
    steps: {
      number: string;
      title: string;
      description: string;
      deliverable: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    headline: string;
    subhead: string;
    hypothesisBanner: string;
    billingMonthly: string;
    billingAnnual: string;
    annualSaveTag: string;
    perMonth: string;
    annualEqNote: string;
    installPrefix: string;
    recommendedBadge: string;
    addonBadge: string;
    threePhaseBadge: string;
    selectCta: string;
    autonomyCaveat: string;
    tiers: Record<
      PackageId,
      {
        name: string;
        specsLabel: string;
        profile: string;
        features: string[];
      }
    >;
    comparisonTitle: string;
    comparisonHeaders: {
      feature: string;
      essentiel: string;
      pro: string;
      intense: string;
      dimacare: string;
    };
    comparisonRows: {
      label: string;
      values: Record<PackageId, string>;
    }[];
  };
  industries: {
    eyebrow: string;
    headline: string;
    subhead: string;
    prospectiveBadge: string;
    sampleConfigLabel: string;
    ctaLabel: string;
    cards: Record<
      IndustryId,
      {
        title: string;
        prospectName: string;
        prospectZone: string;
        jtbdBefore: string;
        jtbdAfter: string;
        equipment: string;
        recommendedPack: string;
        recommendedPackId: PackageId;
        accentLabel: string;
      }
    >;
  };
  impact: {
    eyebrow: string;
    headline: string;
    subhead: string;
    contextTitle: string;
    sourceLabel: string;
    publishedLabel: string;
    contextNote: string;
    sourceCards: Record<
      string,
      {
        title: string;
        context: string;
      }
    >;
    calculator: {
      headline: string;
      subhead: string;
      scenarioATitle: string;
      scenarioBTitle: string;
      outageHoursYear: string;
      avgLoadKw: string;
      gridFactorLabel: string;
      gridFactorPlantOption: string;
      gridFactorFullOption: string;
      solarShareLabel: string;
      baselineLabel: string;
      proposedLabel: string;
      deltaLabel: string;
      avoidedTag: string;
      noReductionTag: string;
      lcaNoteTitle: string;
      lcaNoteBody: string;
      methodologyLabel: string;
      methodologyBody: string;
    };
    roadmapTitle: string;
    roadmapNote: string;
    pillars: {
      code: string;
      title: string;
      body: string;
      status: string;
    }[];
  };
  positioning: {
    eyebrow: string;
    headline: string;
    subhead: string;
    hypothesisTag: string;
    axisXLow: string;
    axisXHigh: string;
    axisYLow: string;
    axisYHigh: string;
    clickPrompt: string;
    fields: {
      investment: string;
      continuity: string;
      autonomy: string;
      noiseOps: string;
      maintenance: string;
      ownership: string;
      pros: string;
      limits: string;
    };
    competitors: Record<
      CompetitorId,
      {
        name: string;
        shortName: string;
        examples: string;
        investment: string;
        continuity: string;
        autonomy: string;
        noiseOps: string;
        maintenance: string;
        ownership: string;
        pros: string[];
        limits: string[];
      }
    >;
    diffTitle: string;
    diffQuote: string;
    diffPoints: string[];
    tradeoffsTitle: string;
    tradeoffs: string[];
  };
  businessModel: {
    eyebrow: string;
    headline: string;
    subhead: string;
    projectionTag: string;
    customerPaysTitle: string;
    customerPaysItems: string[];
    serviceIncludesTitle: string;
    serviceIncludesItems: string[];
    metricsCards: {
      fixedCosts: string;
      variableCosts: string;
      cac: string;
      breakeven: string;
    };
    simulator: {
      title: string;
      essentielSlider: string;
      proSlider: string;
      dimacareSlider: string;
      mrrLabel: string;
      marginLabel: string;
      fixedCostsLabel: string;
      netResultLabel: string;
      breakevenProgress: string;
      breakevenReached: string;
      breakevenShortfall: string;
      fixedBreakdownTitle: string;
      breakdownLabels: Record<string, string>;
    };
  };
  monitoring: {
    eyebrow: string;
    headline: string;
    subhead: string;
    demoBadge: string;
    ctaExplore: string;
    metrics: {
      gridStatus: string;
      soc: string;
      backupLeft: string;
      consumption: string;
      inverterStatus: string;
      voltage: string;
    };
    gridOnline: string;
    gridCut: string;
    inverterBypass: string;
    inverterBattery: string;
    inverterCharging: string;
    chartTitle: string;
    eventsTitle: string;
    whatsappTitle: string;
    whatsappMessages: Record<
      OperatingModeId,
      { time: string; title: string; body: string }[]
    >;
    eventsByMode: Record<OperatingModeId, { time: string; tag: string; text: string }[]>;
  };
  founders: {
    eyebrow: string;
    headline: string;
    subhead: string;
    statementLabel: string;
    statementQuote: string;
    projectBadge: string;
    cards: {
      name: string;
      role: string;
      academic: string;
      initials: string;
      focus: string[];
      bio: string;
    }[];
  };
  documentation: {
    eyebrow: string;
    headline: string;
    subhead: string;
    docTitle: string;
    docSector: string;
    docFounders: string;
    docDescription: string;
    downloadBtn: string;
    viewBtn: string;
    summaryTitle: string;
    summaryItems: { title: string; text: string }[];
    promoFilm: {
      badge: string;
      title: string;
      description: string;
      downloadBtn: string;
      heroLinkLabel: string;
    };
  };
  tunisia: {
    eyebrow: string;
    headline: string;
    subhead: string;
    phases: {
      phase: string;
      region: string;
      status: string;
      detail: string;
    }[];
    corridorsTitle: string;
    prescriberNote: string;
  };
  sources: {
    eyebrow: string;
    headline: string;
    subhead: string;
    groups: {
      topic: string;
      sourceIds: string[];
    }[];
    openLink: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subhead: string;
    locationLabel: string;
    locationValue: string;
    emailLabel: string;
    emailValue: string;
    whatsappLabel: string;
    whatsappValue: string;
    promoHighlightTitle: string;
    promoHighlightBody: string;
    openPromoBtn: string;
    form: {
      name: string;
      namePlaceholder: string;
      businessName: string;
      businessPlaceholder: string;
      category: string;
      corridor: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      preferredPack: string;
      message: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      prototypeDisclaimer: string;
      successTitle: string;
      successBody: string;
      resetBtn: string;
    };
  };
  promoModal: {
    badge: string;
    title: string;
    subtitle: string;
    perks: string[];
    disclaimer: string;
    claimBtn: string;
    whatsappBtn: string;
    dismissBtn: string;
    floatingTrigger: string;
    submittedTitle: string;
    submittedPassCode: string;
  };
  chatbot: {
    launcherLabel: string;
    title: string;
    subtitle: string;
    tabs: {
      chat: string;
      survey: string;
      saved: string;
    };
    welcomeMessage: string;
    welcomeFollowup: string;
    startSurveyCta: string;
    inputPlaceholder: string;
    sendAria: string;
    faqChips: { id: string; question: string; answer: string }[];
    survey: {
      intro: string;
      stepLabels: string[];
      qBusiness: string;
      businessOptions: string[];
      qProblem: string;
      problemOptions: string[];
      qAlternative: string;
      alternativeOptions: string[];
      qAlternativePain: string;
      alternativePainPlaceholder: string;
      qBudget: string;
      budgetOptions: string[];
      qContact: string;
      contactNamePlaceholder: string;
      contactBusinessPlaceholder: string;
      contactInfoPlaceholder: string;
      submitBtn: string;
      submitting: string;
      skipContactHint: string;
      successTitle: string;
      successRecommendation: string;
      successSavedNote: string;
      restartSurvey: string;
    };
    savedVault: {
      title: string;
      empty: string;
      exportJson: string;
      exportCsv: string;
      totalPrefix: string;
      budgetLabel: string;
      altLabel: string;
    };
  };
  footer: {
    tagline: string;
    academicNote: string;
    rights: string;
  };
}
