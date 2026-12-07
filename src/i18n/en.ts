import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'DimaEnergy — Silent Battery-as-a-Service for Tunisian Businesses',
    description:
      'Wall-mounted LiFePO4 battery backup, <20 ms automatic switchover, active surge protection, and 24/7 monitoring in Sfax, Tunisia — with zero upfront hardware CAPEX.',
  },
  nav: {
    home: 'Home',
    solution: 'Solution',
    technology: 'Technology',
    impact: 'Impact',
    positioning: 'Positioning',
    pricing: 'Pricing',
    about: 'About Us',
    contact: 'Contact',
    requestDemo: 'Request a Demo',
    pilotOfferBadge: 'Sfax Pilot Offer',
  },
  hero: {
    badge: 'Battery-as-a-Service · Phase 1: Sfax, Tunisia',
    headlineStart: 'Your business never stops.',
    headlineAccent: 'Neither should your power.',
    subtext:
      'DimaEnergy protects the businesses that keep Tunisia moving with silent, intelligent battery backup — without the upfront investment.',
    ctaPrimary: 'Explore the Solution',
    ctaSecondary: 'Request a Demo',
    trustStrip: [
      { label: 'Silent backup', sub: 'Zero diesel noise or exhaust' },
      { label: 'Automatic switching', sub: 'Target < 20 ms transfer' },
      { label: 'LiFePO4 technology', sub: '1.5–2h vital autonomy target' },
      { label: '24/7 monitoring', sub: 'WhatsApp alerts & < 4h SLA target' },
    ],
    assumptionNote:
      'Interactive 3D architectural concept render — target specifications per Lean Canvas assumptions.',
    renderBadge: 'ILLUSTRATIVE 3D CONCEPT · DRAG TO ORBIT',
    explodeToggle: 'Explode Layers',
    assembleToggle: 'Assemble Cabinet',
  },
  problem: {
    eyebrow: '01 · The Interruption Problem',
    headline: 'When electricity stops, business shouldn’t.',
    subhead:
      'During summer STEG load-shedding (1–2h between 11:00 and 18:00) and year-round voltage fluctuations, urban businesses in Sfax face lost sales, damaged hardware, and impossible backup choices.',
    threePains: [
      {
        title: 'Peak-hour STEG outages',
        detail:
          'Summer interruptions between 11:00 and 18:00 halt service during peak footfall, causing direct revenue loss and cold-chain spoilage.',
      },
      {
        title: 'Voltage surges & drops',
        detail:
          'Year-round grid instability strains refrigeration compressors, cardio treadmills, POS terminals, and sensitive IT equipment.',
      },
      {
        title: 'The CAPEX & urban blocker',
        detail:
          'Diesel generators are noisy and restricted in dense urban zones; solar + battery setups demand 15,000–35,000 DT cash (often unfeasible for tenants).',
      },
    ],
    scenariosTitle: 'Interactive Operational Scenarios',
    scenarios: {
      pastry: {
        tab: 'Restaurants & Pastry Shops',
        headline: 'Refrigerated display cases, cold rooms & POS at peak service',
        risks: [
          'Cold-room temperature rise risking stock spoilage during 1–2h summer cuts',
          'POS, payment terminal, and Wi-Fi shutdown stopping customer checkout',
          'Compressor damage from voltage spikes upon grid return',
          'Impossible to run noisy, fume-emitting diesel near food preparation',
        ],
        defaultCustomers: 38,
        defaultTicketDt: 22,
        defaultSpoilageDt: 280,
      },
      gym: {
        tab: 'Private Gyms',
        headline: 'Cardio equipment, access gates, reception & indoor lighting',
        risks: [
          'Abrupt treadmill and motorized cardio stoppages mid-workout',
          'Access control turnstiles and reception software offline',
          'Lighting blackout compromising member comfort and safety',
          'Diesel noise and vibration unacceptable in urban fitness spaces',
        ],
        defaultCustomers: 45,
        defaultTicketDt: 18,
        defaultSpoilageDt: 160,
      },
      hotel: {
        tab: 'Urban Hotels',
        headline: 'Reception PMS, IT infrastructure & critical kitchen refrigeration',
        risks: [
          '10–30s diesel transfer drops check-in terminals, routers, and PMS',
          'Kitchen cold-storage and prep refrigeration vulnerability',
          'Guest experience degradation during peak afternoon arrivals',
          'Upfront CAPEX constraints for full-building backup installations',
        ],
        defaultCustomers: 24,
        defaultTicketDt: 85,
        defaultSpoilageDt: 340,
      },
    },
    calc: {
      title: 'Hypothetical Outage-Cost Estimator',
      badge: 'ILLUSTRATIVE ESTIMATE · NOT VERIFIED SAVINGS',
      categoryLabel: 'Business category',
      customersLabel: 'Estimated customers affected per outage',
      ticketLabel: 'Average transaction value (DT)',
      durationLabel: 'Interruption duration (hours)',
      spoilageLabel: 'Est. spoilage / equipment stress (DT)',
      hoursUnit: 'h',
      dtUnit: 'DT',
      resultLabel: 'Illustrative single-outage exposure',
      annualizedLabel: 'Across 18 summer events / year (illustrative)',
      disclaimer:
        'Illustrative scenario calculator using your inputs to help estimate business exposure. Not a guaranteed or measured financial saving.',
      prefillCta: 'Protect These Circuits — Request Demo',
    },
  },
  showcase: {
    eyebrow: '02 · Introducing DimaEnergy',
    headline: 'Meet your business’s new energy safety net.',
    subhead:
      'A silent, wall-mounted hybrid inverter and certified-market LiFePO4 battery cabinet wired exclusively to your vital circuits — delivered as a supervised monthly service.',
    hotspotsTitle: 'Inspect the 5 Core Architecture Layers',
    hotspots: {
      inverter: {
        code: '01',
        title: 'Hybrid Inverter Core',
        summary:
          'Bidirectional power stage managing AC/DC conversion, grid synchronization, and active voltage conditioning.',
        spec: '5 kW / 8 kW / 12 kW 3-ph configurations',
      },
      lifepo4: {
        code: '02',
        title: 'Modular LiFePO4 Battery Stack',
        summary:
          'High-cycle lithium iron phosphate storage engineered for silent indoor operation and 1.5–2h target autonomy on vital circuits.',
        spec: '5 kWh / 10 kWh / 15 kWh capacity',
      },
      switchover: {
        code: '03',
        title: 'Automatic Transfer (< 20 ms)',
        summary:
          'Sub-20 millisecond solid-state cutover prevents POS terminals, routers, cardio consoles, and refrigeration controllers from rebooting.',
        spec: 'Target transfer < 20 ms',
      },
      subpanel: {
        code: '04',
        title: 'Dedicated Vital-Circuits Subpanel',
        summary:
          'Separates critical loads (cold rooms, POS, reception IT, lighting) from non-essential heavy loads with active surge clamping.',
        spec: 'Active voltage & surge protection',
      },
      telemetry: {
        code: '05',
        title: '24/7 IoT & WhatsApp Monitoring',
        summary:
          'Cellular SIM/cloud telemetry tracks grid events, state of charge, cold-chain alerts, overnight waste, and dispatches < 4h SLA interventions.',
        spec: 'SIM/Cloud + WhatsApp alerts',
      },
    },
    cycleTitle: '4-Stage Operating Cycle Simulation',
    modes: {
      normal: {
        label: '01 · Normal Supply',
        badge: 'STEG GRID NORMAL',
        title: 'Grid powers vital loads & conditions voltage',
        description:
          'STEG supplies vital circuits through DimaEnergy’s active voltage protection while maintaining LiFePO4 reserve near 96% SoC.',
        flowNote: 'Grid → Protection Stage → Vital Circuits (Float charge active)',
      },
      outage: {
        label: '02 · Grid Cut (<20 ms)',
        badge: 'STEG OUTAGE DETECTED',
        title: 'Instant isolation & sub-20 ms solid-state switch',
        description:
          'On grid loss or dangerous voltage drop, the hybrid inverter isolates STEG and transfers load to LiFePO4 in under 20 ms — POS and routers never drop.',
        flowNote: 'STEG Isolated → Inverter Transfer < 20 ms → WhatsApp Alert Sent',
      },
      backup: {
        label: '03 · Battery Backup',
        badge: 'SILENT LiFePO4 BACKUP',
        title: '1.5–2h silent continuity across vital circuits',
        description:
          'Clean, silent pure-sine power keeps cold rooms, display cases, cardio machines, or hotel reception operational with live remaining-runtime tracking.',
        flowNote: 'LiFePO4 Stack → Hybrid Inverter → Vital Business Loads',
      },
      restoration: {
        label: '04 · Grid Restoration',
        badge: 'STEG RESTORED & RECHARGING',
        title: 'Safe stabilization check & automated recharge',
        description:
          'Once STEG voltage stabilizes beyond surge thresholds, DimaEnergy seamlessly resynchronizes and recharges the battery for the next cycle.',
        flowNote: 'Voltage Check OK → Grid Resync → Controlled LiFePO4 Recharge',
      },
    },
  },
  howItWorks: {
    eyebrow: '03 · Deployment Sequence',
    headline: 'From site audit to autonomous protection.',
    subhead:
      'Zero CAPEX procurement headache. DimaEnergy and certified local electrical/refrigeration partners handle sizing, cabling, supervision, and lifecycle care.',
    steps: [
      {
        number: '01',
        title: 'Energy Assessment',
        description:
          'On-site audit in Sfax to map critical electrical circuits (cold rooms, POS, reception IT, cardio) and eliminate non-essential waste.',
        deliverable: 'Vital-circuit load profile & sizing',
      },
      {
        number: '02',
        title: 'Wall-Mounted Installation',
        description:
          'Compact cabinet installation wiring the hybrid inverter, LiFePO4 modules, and dedicated vital-circuit subpanel without structural disruption.',
        deliverable: 'Relocatable subpanel & surge protection',
      },
      {
        number: '03',
        title: 'Automatic Protection',
        description:
          'Under 20 ms switchover during STEG cuts and continuous voltage regulation against surges and brownouts — silently, with zero fumes.',
        deliverable: 'Target 1.5–2h continuity & >= 99.5% uptime goal',
      },
      {
        number: '04',
        title: 'Continuous Monitoring',
        description:
          '24/7 cloud telemetry, instant WhatsApp alerts (outages, cold-chain drift, overnight consumption), monthly report, and < 4h target SLA maintenance.',
        deliverable: 'Battery replacement & maintenance included',
      },
    ],
  },
  pricing: {
    eyebrow: '04 · Technology & Configurations',
    headline: 'Predictable monthly OPEX. Zero hardware purchase.',
    subhead:
      'Choose a subscription sized to your critical electrical circuits, or enroll existing backup hardware into DimaCare supervision.',
    hypothesisBanner:
      'Proposed HT pricing hypotheses from Lean Canvas — subject to site audit and field validation.',
    billingMonthly: 'Monthly Billing',
    billingAnnual: 'Annual Commitment',
    annualSaveTag: 'Lower monthly eq.',
    perMonth: 'DT / month HT',
    annualEqNote: 'annual monthly equivalent',
    installPrefix: 'One-time installation:',
    recommendedBadge: 'MOST VERSATILE · PRO',
    addonBadge: 'MONITORING ADD-ON',
    threePhaseBadge: 'THREE-PHASE',
    selectCta: 'Configure This Pack',
    autonomyCaveat:
      'Note: Actual backup duration (target 1.5–2h) depends directly on connected vital loads, power factor, and operating conditions at the client site.',
    tiers: {
      essentiel: {
        name: 'Pack Essentiel',
        specsLabel: '5 kW Hybrid · 5 kWh LiFePO4',
        profile: 'Cafés, neighborhood pastry counters, POS & cold display cases',
        features: [
          'Automatic < 20 ms transfer on vital circuits',
          'Active STEG voltage & surge protection',
          '24/7 monitoring + WhatsApp outage alerts',
          'Maintenance & battery replacement included',
        ],
      },
      pro: {
        name: 'Pack Pro',
        specsLabel: '8 kW Hybrid · 10 kWh LiFePO4',
        profile: 'Full artisan pastry shops, restaurants & private gyms',
        features: [
          'Covers multiple cold rooms / cardio zones & POS',
          'Automatic < 20 ms switchover + active stabilization',
          'WhatsApp alerts (outages, cold drift, night waste)',
          'Priority < 4h target SLA & full lifecycle replacement',
        ],
      },
      intense: {
        name: 'Pack Intense',
        specsLabel: '12 kW 3-Phase · 15 kWh LiFePO4',
        profile: 'Urban boutique hotels, 3-phase kitchens & larger fitness clubs',
        features: [
          'Balanced three-phase protection for heavy vital loads',
          'Reception PMS, IT, cold storage & critical kitchen bus',
          'Monthly executive energy & outage telemetry report',
          'Relocatable contract + < 4h target SLA maintenance',
        ],
      },
      dimacare: {
        name: 'DimaCare',
        specsLabel: 'Already Equipped Sites',
        profile: 'Businesses that already own compatible solar/inverter hardware',
        features: [
          'IoT telemetry retrofitting & 24/7 supervision',
          'WhatsApp alerts & overnight waste detection',
          'Preventive maintenance & < 4h SLA support',
          '600 DT onboarding setup · 190 DT/month HT',
        ],
      },
    },
    comparisonTitle: 'Technical & Commercial Comparison',
    comparisonHeaders: {
      feature: 'Specification / Service',
      essentiel: 'Essentiel',
      pro: 'Pro',
      intense: 'Intense',
      dimacare: 'DimaCare',
    },
    comparisonRows: [
      {
        label: 'Inverter Power Capacity',
        values: {
          essentiel: '5 kW (1-ph)',
          pro: '8 kW (1-ph)',
          intense: '12 kW (3-ph)',
          dimacare: 'Client hardware',
        },
      },
      {
        label: 'LiFePO4 Storage Capacity',
        values: {
          essentiel: '5 kWh',
          pro: '10 kWh',
          intense: '15 kWh',
          dimacare: 'Client hardware',
        },
      },
      {
        label: 'One-time Installation / Onboarding',
        values: {
          essentiel: '1,200 DT',
          pro: '1,600 DT',
          intense: '2,200 DT',
          dimacare: '600 DT',
        },
      },
      {
        label: 'Monthly Subscription (HT)',
        values: {
          essentiel: '590 DT/mo',
          pro: '950 DT/mo',
          intense: '1,450 DT/mo',
          dimacare: '190 DT/mo',
        },
      },
      {
        label: 'Annual Commitment Equivalent',
        values: {
          essentiel: '520 DT/mo eq.',
          pro: '850 DT/mo eq.',
          intense: '1,280 DT/mo eq.',
          dimacare: '—',
        },
      },
      {
        label: 'Maintenance & Battery Replacement',
        values: {
          essentiel: 'Included',
          pro: 'Included',
          intense: 'Included',
          dimacare: 'Maintenance SLA',
        },
      },
      {
        label: 'Ideal Business Profile',
        values: {
          essentiel: 'Compact pastry / POS',
          pro: 'Pastry / Restaurant / Gym',
          intense: 'Hotel / 3-ph Kitchen',
          dimacare: 'Already equipped',
        },
      },
    ],
  },
  industries: {
    eyebrow: '05 · Industry Solutions',
    headline: 'Different businesses. One essential need: continuity.',
    subhead:
      'Designed around high-criticality urban establishments in Sfax where a single 90-minute afternoon cut hurts inventory, hardware, and reputation.',
    prospectiveBadge: 'PROSPECTIVE EARLY-ADOPTER TARGET · NOT AN ACTIVE CLIENT',
    sampleConfigLabel: 'Illustrative sample configuration',
    ctaLabel: 'Simulate This Vertical',
    cards: {
      pastry: {
        title: 'Restaurants & Pastry Shops',
        prospectName: 'Pâtisserie Dammak (Sfax)',
        prospectZone: 'Targeted Sfax Beachhead',
        jtbdBefore:
          'Vitrines, cold rooms, and POS registers vulnerable to 11:00–18:00 STEG outages and compressor-damaging voltage spikes.',
        jtbdAfter:
          'Silent 1.5–2h continuity keeps refrigeration temperatures safe, checkout operational, and triggers instant WhatsApp temperature/outage alerts.',
        equipment: '8 kW Hybrid + 10 kWh LiFePO4 + Vital Cold/POS Subpanel',
        recommendedPack: 'Pack Pro · 950 DT/mo HT',
        recommendedPackId: 'pro',
        accentLabel: 'COLD-CHAIN & POS PROTECTION',
      },
      gym: {
        title: 'Private Gyms',
        prospectName: 'Salle de sport Omega (Sfax)',
        prospectZone: 'Targeted Sfax Beachhead',
        jtbdBefore:
          'Cardio treadmills, turnstile access control, and indoor lighting disrupted by sudden grid drops — with diesel forbidden indoors.',
        jtbdAfter:
          'Quiet indoor wall-mounted cabinet sustains reception, access control, lighting, and priority cardio lines with zero exhaust or vibration.',
        equipment: '8 kW Hybrid + 10 kWh LiFePO4 + Surge Arrestor',
        recommendedPack: 'Pack Pro · 950 DT/mo HT',
        recommendedPackId: 'pro',
        accentLabel: 'SILENT INDOOR CONTINUITY',
      },
      hotel: {
        title: 'Urban Hotels',
        prospectName: 'Hôtel Borj Dhiafa (Rte Soukra, Sfax)',
        prospectZone: 'Targeted Sfax Beachhead',
        jtbdBefore:
          'Slow 10–30s generator changeover resets reception PMS, Wi-Fi, and routers while kitchen refrigeration faces STEG peaks.',
        jtbdAfter:
          'Sub-20 ms solid-state cutover eliminates IT reboots at reception and shields critical kitchen cold rooms across three-phase circuits.',
        equipment: '12 kW 3-Phase Hybrid + 15 kWh LiFePO4 + IoT Gateway',
        recommendedPack: 'Pack Intense · 1,450 DT/mo HT',
        recommendedPackId: 'intense',
        accentLabel: 'THREE-PHASE PMS & KITCHEN SAFETY',
      },
    },
  },
  impact: {
    eyebrow: '06 · Carbon Footprint & Sustainability Strategy',
    headline: 'Reliable energy. A more responsible future.',
    subhead:
      'Energy resilience is only part of the transition. How we generate, store, consume, and manage energy matters too.',
    contextTitle: 'Tunisia’s Institutional Energy & Climate Context',
    sourceLabel: 'Source',
    publishedLabel: 'Ref',
    contextNote:
      'Note: Figures below reflect official national indicators and context — never presented as DimaEnergy achievements.',
    sourceCards: {
      ndc3: {
        title: 'Tunisia NDC 3.0 Carbon-Intensity Targets',
        context:
          'Submitted to UNFCCC (April 2026): -46.4% carbon-intensity target by 2030 and -62% by 2035 compared with 2010 baseline.',
      },
      steg2024: {
        title: 'STEG Power Plant Carbon Intensity',
        context:
          'Reported generation intensity of STEG power plants in 2024 (418.9 gCO2eq/kWh). Displayed strictly as a reference indicator, not a complete consumption/lifecycle factor.',
      },
      anme: {
        title: 'Buildings Share of Energy Demand',
        context:
          'According to ANME, residential and commercial buildings represent approximately 27% of Tunisia’s energy consumption.',
      },
      snte: {
        title: 'National Ecological Transition Strategy',
        context:
          'Ministry of Environment roadmap steering Tunisia toward circular resource efficiency and climate resilience through 2035–2050.',
      },
    },
    calculator: {
      headline: 'Understand the environmental impact of your backup energy.',
      subhead:
        'Compare a conventional diesel generator baseline against a DimaEnergy battery system across grid-charged and solar-assisted configurations.',
      scenarioATitle: 'Scenario A · Conventional Diesel Backup',
      scenarioBTitle: 'Scenario B · DimaEnergy Backup System',
      outageHoursYear: 'Displaced backup runtime (hours / year)',
      avgLoadKw: 'Average protected critical load (kW)',
      gridFactorLabel: 'Grid emission factor boundary',
      gridFactorPlantOption: '418.9 gCO2eq/kWh (STEG 2024 plant reference)',
      gridFactorFullOption: '558.0 gCO2e/kWh (Grid consumption + upstream sensitivity)',
      solarShareLabel: 'Solar-charged share of backup energy (%)',
      baselineLabel: 'Scenario A · Diesel combustion emissions',
      proposedLabel: 'Scenario B · Electricity charging emissions',
      deltaLabel: 'Estimated operational difference',
      avoidedTag: 'Estimated operational emissions lower than diesel baseline',
      noReductionTag:
        'No guaranteed reduction: grid-only charging does not automatically beat efficient baselines unless solar-assisted or displacing inefficient diesel.',
      lcaNoteTitle: 'Battery Lifecycle & Incomplete Data Transparency',
      lcaNoteBody:
        'A battery charged 100% from a fossil-heavy grid is not automatically a carbon-reduction asset. Furthermore, LiFePO4 manufacturing and end-of-life lifecycle emissions (cradle-to-grave LCA) are excluded/marked incomplete here until verified manufacturer and Tunisian recycling partner factors are established.',
      methodologyLabel: 'Assumptions & Methodology',
      methodologyBody:
        'Diesel baseline uses 0.40 L/kWh small-generator fuel consumption × 2.68 kgCO2e/L direct combustion factor (~1.07 kgCO2e/kWh delivered). DimaEnergy operational intensity equals (Backup kWh × (1 − Solar%)) × selected grid factor (assuming 88% round-trip battery efficiency). Zero carbon credits or net-zero claims are implied.',
    },
    roadmapTitle: 'Environmental Commitment Roadmap (Development Pillars)',
    roadmapNote:
      'Battery recovery and recycling are presented strictly as a structured development commitment aligned with Tunisia’s ANGED framework (Law n° 96-41 & Decree n° 2005-3395) until an operational recycling partner is formally signed.',
    pillars: [
      {
        code: 'Pillar 01',
        title: 'Renewable Integration Readiness',
        body: 'Hybrid inverter architecture designed to accept future rooftop or community solar inputs wherever site orientation and tenant agreements permit.',
        status: 'Architecture ready',
      },
      {
        code: 'Pillar 02',
        title: 'Energy Intelligence & Waste Reduction',
        body: '24/7 sub-metering and WhatsApp overnight waste alerts help owners curb unnecessary standby consumption across commercial buildings.',
        status: 'Core software scope',
      },
      {
        code: 'Pillar 03',
        title: 'Extended Equipment Lifespan',
        body: 'Predictive maintenance, modular cell servicing, and active voltage conditioning protect both DimaEnergy batteries and client cold-chain compressors.',
        status: 'Included in SLA model',
      },
      {
        code: 'Pillar 04',
        title: 'Responsible End-of-Life Battery Governance',
        body: 'Commit to documented serial traceability and compliant collection via ANGED-accredited hazardous waste and Eco-Batterie channels before commercial scale-up.',
        status: 'Development commitment',
      },
    ],
  },
  positioning: {
    eyebrow: '07 · Competitive Positioning Matrix',
    headline: 'Why DimaEnergy occupies a different position.',
    subhead:
      'Click any solution node on the positioning quadrant to inspect qualitative capabilities, ownership friction, and operational limits.',
    hypothesisTag: 'QUALITATIVE POSITIONING HYPOTHESIS · MARKET VALIDATION IN PROGRESS',
    axisXLow: 'Low Initial Investment',
    axisXHigh: 'High Initial Investment',
    axisYLow: 'Low Business Continuity',
    axisYHigh: 'High Business Continuity',
    clickPrompt: 'Click a node to inspect',
    fields: {
      investment: 'Initial Investment',
      continuity: 'Backup Capability',
      autonomy: 'Autonomy Profile',
      noiseOps: 'Noise & Operational Constraints',
      maintenance: 'Maintenance Burden',
      ownership: 'Ownership Model',
      pros: 'Key Advantages',
      limits: 'Key Limitations',
    },
    competitors: {
      monitoring: {
        name: 'Monitoring-Only IoT Systems',
        shortName: 'IoT Monitoring',
        examples: 'e.g. Wattnow, BWS (Lean Canvas benchmarks)',
        investment: 'Low–Moderate software & sensor setup',
        continuity: '0 W supplied during grid outage',
        autonomy: 'None — visibility only without power delivery',
        noiseOps: 'Silent, passive metering',
        maintenance: 'SaaS subscription & sensor upkeep',
        ownership: 'Sensor purchase / SaaS',
        pros: ['Real-time consumption visibility', 'Energy anomaly alerts'],
        limits: ['Supplies 0 W when STEG cuts power', 'Cold rooms and POS still go dark'],
      },
      ups: {
        name: 'Conventional IT UPS Systems',
        shortName: 'IT UPS',
        examples: 'e.g. APC, Socomec',
        investment: 'Low–Moderate per-unit purchase',
        continuity: 'Short ride-through for IT/POS only',
        autonomy: 'Typically 5–15 minutes only',
        noiseOps: 'Lead-acid battery degradation in heat',
        maintenance: 'Client bears replacement every 1–2 years',
        ownership: 'Outright hardware purchase',
        pros: ['Fast IT switchover', 'Low upfront barrier for single registers'],
        limits: [
          'Cannot sustain refrigeration or cardio loads for 1.5–2h',
          'No WhatsApp cold-chain alerts or <4h field SLA',
        ],
      },
      diesel: {
        name: 'Diesel Generators',
        shortName: 'Diesel Genset',
        examples: 'e.g. Parenin, Ingco',
        investment: 'Significant CAPEX + fuel logistics',
        continuity: 'Delayed transfer (10–30s outage gap)',
        autonomy: 'Dependent on fuel storage & refueling',
        noiseOps: 'High noise, vibration & fumes — restricted in urban areas',
        maintenance: 'Heavy oil/filter upkeep & mechanical breakdowns',
        ownership: 'Outright purchase + volatile fuel OPEX',
        pros: ['Long runtime if fuel & outdoor space exist', 'High peak power capability'],
        limits: [
          '10–30s cut drops POS, Wi-Fi, and PMS routers',
          'Noise & exhaust prohibited in urban restaurants/gyms',
        ],
      },
      solar: {
        name: 'Outright Solar + Battery Purchase',
        shortName: 'Outright Solar+Battery',
        examples: 'e.g. Tech Solaire, Watany',
        investment: 'High upfront CAPEX (15,000–35,000 DT cash)',
        continuity: 'Strong if properly sized with hybrid inverter',
        autonomy: 'Multi-hour depending on bank size',
        noiseOps: 'Requires roof access — impossible for commercial tenants',
        maintenance: 'Client handles warranty claims & battery capex',
        ownership: 'Heavy upfront ownership (batteries excluded from PROSOL)',
        pros: ['Produces renewable daytime energy', 'Long-term asset if property is owned'],
        limits: [
          'Prohibitive 15k–35k DT cash outlay for SMEs',
          'Batteries outside PROSOL; unusable for leased storefronts',
        ],
      },
      dimaenergy: {
        name: 'DimaEnergy Battery-as-a-Service',
        shortName: 'DimaEnergy BaaS',
        examples: 'Integrated BaaS Model (Proposed)',
        investment: '0 DT hardware purchase · 1,200–2,200 DT installation fee',
        continuity: 'Instant < 20 ms switchover on critical circuits',
        autonomy: '1.5–2h target autonomy sized to vital loads',
        noiseOps: 'Silent, indoor wall-mounted, relocatable for tenants',
        maintenance: 'Fully managed: maintenance & battery replacement included',
        ownership: 'All-inclusive monthly/annual OPEX subscription',
        pros: [
          'Turns 15k–35k DT CAPEX into predictable monthly OPEX',
          'WhatsApp alerts, < 4h target SLA & zero diesel fumes',
        ],
        limits: [
          'Designed for vital circuits, not whole-building heavy HVAC',
          'Requires site audit and ongoing subscription commitment',
        ],
      },
    },
    diffTitle: 'What makes the integrated BaaS model defensible',
    diffQuote:
      '“From expensive hardware ownership to guaranteed operational continuity as a service.”',
    diffPoints: [
      'Tripartite operational architecture combining 48-month asset leasing, local refrigeration/electrical prescribers, and a < 4h target SLA',
      'Pre-wired vital-circuit subpanel + 12–24 month battery replacement coverage creating structural stickiness',
      'Hyper-local Sfax field telemetry mapping micro-outages, surge zones, and commercial load profiles',
    ],
    tradeoffsTitle: 'Intentional Strategic Trade-Offs (What We Do NOT Do)',
    tradeoffs: [
      'No outright standalone hardware retail — keeps capital barrier near zero for SMEs',
      'No whole-building oversizing — focuses strictly on revenue-critical vital circuits',
      'No combustion generators — zero noise, zero urban exhaust',
    ],
  },
  businessModel: {
    eyebrow: '08 · Business Model & Financial Transparency',
    headline: 'An energy service designed around your business.',
    subhead:
      'Transparent unit economics modeled from the Lean Canvas. All figures represent project assumptions and break-even targets, not realized revenue.',
    projectionTag: 'STARTUP MODEL ASSUMPTIONS · NOT VERIFIED FINANCIAL PERFORMANCE',
    customerPaysTitle: 'What the client pays (HT)',
    customerPaysItems: [
      'One-time installation fee: 1,200 DT (Essentiel) / 1,600 DT (Pro) / 2,200 DT (Intense)',
      'Predictable monthly or annual OPEX subscription (590–1,450 DT/mo)',
      'DimaCare retrofit monitoring option: 600 DT + 190 DT/mo',
    ],
    serviceIncludesTitle: 'What DimaEnergy delivers end-to-end',
    serviceIncludesItems: [
      'Wall-mounted hybrid inverter + LiFePO4 battery access (zero hardware CAPEX)',
      'Vital-circuit subpanel wiring, active surge protection & relocatability',
      '24/7 SIM/cloud supervision, WhatsApp alerts, < 4h target SLA & battery replacement',
    ],
    metricsCards: {
      fixedCosts: '8,000 DT/mo fixed operating base',
      variableCosts: '350–490 DT/client/mo (48-mo lease + SIM/maint.)',
      cac: '~600 DT est. CAC (covered by install fee)',
      breakeven: '27 BaaS clients (19,270 DT target MRR)',
    },
    simulator: {
      title: 'Interactive Break-Even & Unit Economics Explorer',
      essentielSlider: 'Active Essentiel Subscribers (590 DT/mo)',
      proSlider: 'Active Pro Subscribers (950 DT/mo)',
      dimacareSlider: 'Active DimaCare Subscribers (190 DT/mo)',
      mrrLabel: 'Projected Monthly Recurring Revenue (HT)',
      marginLabel: 'Estimated Contribution Margin (after leasing & SIM/maint.)',
      fixedCostsLabel: 'Fixed Operating Cost Base',
      netResultLabel: 'Projected Monthly Operating Balance',
      breakevenProgress: 'Break-even progress vs 8,000 DT fixed base',
      breakevenReached: 'Target break-even threshold covered in simulation',
      breakevenShortfall: 'Additional margin needed to cover 8,000 DT fixed base',
      fixedBreakdownTitle: 'Lean Canvas Monthly Fixed Cost Breakdown (8,000 DT)',
      breakdownLabels: {
        founders: 'Founders (2)',
        technician: 'Technician (1)',
        workshop: 'Workshop & Stock',
        commercial: 'Commercial / Sales',
        cloud: 'Cloud & Accounting',
        transport: 'Field Transport',
      },
    },
  },
  monitoring: {
    eyebrow: '09 · Digital Supervision & Alerting',
    headline: 'Explore the Monitoring Experience.',
    subhead:
      'Hardware keeps your lights on; software keeps you in control. Simulate live grid conditions below to see how DimaEnergy monitors vital circuits and alerts managers over WhatsApp.',
    demoBadge: 'DEMO DATA · SIMULATED TELEMETRY',
    ctaExplore: 'Explore the Monitoring Experience',
    metrics: {
      gridStatus: 'STEG Grid Status',
      soc: 'Battery State of Charge',
      backupLeft: 'Est. Backup Remaining',
      consumption: 'Vital Load Power',
      inverterStatus: 'Inverter State',
      voltage: 'Line Voltage',
    },
    gridOnline: 'CONNECTED · STABLE',
    gridCut: 'INTERRUPTED · ISOLATED',
    inverterBypass: 'Grid Pass-Through + Float',
    inverterBattery: 'Inverting LiFePO4 (<20 ms)',
    inverterCharging: 'Recharging + Sync',
    chartTitle: 'Simulated Vital-Load Power Profile (kW)',
    eventsTitle: 'System Event Stream',
    whatsappTitle: 'Simulated WhatsApp Manager Alerts',
    whatsappMessages: {
      normal: [
        {
          time: '09:15',
          title: 'Daily Health Report · Sfax Site #01',
          body: 'Grid stable at 230 V. LiFePO4 bank 96% charged. Vital cold-chain circuits drawing 4.8 kW.',
        },
        {
          time: '23:40',
          title: 'Overnight Waste Watch',
          body: 'Non-essential espresso boiler left ON after closing (+1.4 kW idle draw detected).',
        },
      ],
      outage: [
        {
          time: '14:12:04',
          title: 'STEG Outage Detected · Instant Protection',
          body: 'Grid voltage dropped to 0 V. DimaEnergy switched vital circuits in 14 ms. POS, cold room & Wi-Fi uninterrupted.',
        },
        {
          time: '14:12:08',
          title: 'Estimated Autonomy',
          body: 'Current load 4.9 kW · Approx. 1h 54m backup remaining at 95% SoC.',
        },
      ],
      backup: [
        {
          time: '14:58',
          title: '45 Min Into STEG Outage · All Systems Normal',
          body: 'Battery at 68% SoC (~1h 22m left). Cold room compressor cycling cleanly with zero thermal alarm.',
        },
      ],
      restoration: [
        {
          time: '15:31',
          title: 'STEG Restored · Battery Recharging',
          body: 'Grid stabilized at 231 V after 79-min outage. Vital circuits experienced 0 s downtime. Recharging from 72%.',
        },
      ],
    },
    eventsByMode: {
      normal: [
        { time: '10:42', tag: 'SYNC', text: 'STEG grid voltage nominal (230 V, 50.0 Hz)' },
        { time: '09:15', tag: 'REPORT', text: 'Morning WhatsApp status dispatched to manager' },
        { time: '02:10', tag: 'PROTECT', text: 'Minor voltage spike (+14 V) clamped safely' },
      ],
      outage: [
        { time: '14:12:04.014', tag: 'SWITCH', text: 'Transfer completed in 14 ms (< 20 ms target)' },
        { time: '14:12:04.000', tag: 'CUT', text: 'STEG feed lost — solid-state relay opened' },
        { time: '14:12:06', tag: 'ALERT', text: 'WhatsApp outage alert delivered to owner' },
      ],
      backup: [
        { time: '14:58', tag: 'TELEMETRY', text: 'LiFePO4 cell temp 28.4 °C · Balanced discharge' },
        { time: '14:35', tag: 'LOAD', text: 'Cold-room compressor cycle absorbed smoothly (4.6 kW)' },
        { time: '14:12', tag: 'BACKUP', text: 'Continuous silent supply active (0 dB diesel)' },
      ],
      restoration: [
        { time: '15:31', tag: 'CHARGE', text: 'Battery recharge ramped at 1.8 kW controlled rate' },
        { time: '15:30', tag: 'VERIFY', text: 'Grid stability hold window passed (60 s anti-surge)' },
        { time: '15:29', tag: 'ALERT', text: 'STEG restoration WhatsApp confirmation sent' },
      ],
    },
  },
  founders: {
    eyebrow: '10 · Founders & Entrepreneurial Story',
    headline: 'Built by the next generation of engineers.',
    subhead:
      'Born as an entrepreneurship engineering venture in Sfax, Tunisia — bridging data engineering discipline with real-world commercial power continuity.',
    statementLabel: 'Founders’ Shared Statement',
    statementQuote:
      '“We believe that reliable energy should not be a privilege reserved for businesses that can afford expensive infrastructure. By combining engineering, data and an innovative service model, we aim to make business continuity more accessible and energy management more intelligent.”',
    projectBadge: 'Entrepreneurship Academic Project · Tunisia',
    cards: [
      {
        name: 'Med Salim Gharsellaoui',
        role: 'Co-Founder',
        academic: 'Data Engineering Student · I3',
        initials: 'SG',
        focus: [
          'Data engineering & telemetry pipelines',
          'Intelligent monitoring architecture',
          'Data-driven outage & load insights',
          'Digital product & IoT system design',
        ],
        bio: 'Leading DimaEnergy’s technical telemetry concept, transforming raw grid disturbance and battery performance signals into real-time actionable alerts and reliability metrics.',
      },
      {
        name: 'Nour Abed',
        role: 'Co-Founder',
        academic: 'Data Engineering Student · I3',
        initials: 'NA',
        focus: [
          'Data engineering & product development',
          'BaaS business model & pricing modeling',
          'Data-driven commercial decision-making',
          'Digital innovation & customer discovery',
        ],
        bio: 'Driving DimaEnergy’s product strategy, unit-economics modeling, and Sfax merchant discovery — turning complex hardware leasing mechanics into an accessible service.',
      },
    ],
  },
  documentation: {
    eyebrow: '11 · Project Documentation',
    headline: 'Explore the thinking behind DimaEnergy.',
    subhead:
      'Inspect or download the original Lean Canvas PDF used as the single authoritative reference for this prototype.',
    docTitle: 'DimaEnergy — Lean Canvas',
    docSector: 'Sector: EnergyTech / CleanTech / BaaS',
    docFounders: 'Authors: Nour Abed & Med Salim Gharsellaoui',
    docDescription:
      'Original project Lean Canvas detailing customer segments in Sfax, STEG problem hypotheses, BaaS unit economics, competitive alternatives, channels, and target KPIs.',
    downloadBtn: 'Download Lean Canvas PDF',
    viewBtn: 'View Lean Canvas',
    summaryTitle: 'Core Pillars Documented in the Canvas',
    summaryItems: [
      {
        title: 'Business Model & Unit Economics',
        text: 'Turns 15k–35k DT hardware CAPEX into 590–1,450 DT/mo OPEX; 8,000 DT fixed base; 27-client break-even (20 with DimaCare).',
      },
      {
        title: 'Product Configurations',
        text: 'Essentiel (5 kW / 5 kWh), Pro (8 kW / 10 kWh), Intense (12 kW 3-ph / 15 kWh), plus DimaCare monitoring add-on.',
      },
      {
        title: 'Competitive Positioning',
        text: 'Benchmarks vs diesel gensets (Parenin, Ingco), outright solar (Tech Solaire, Watany), IT UPS (APC, Socomec), and IoT (Wattnow, BWS).',
      },
      {
        title: 'Research & Sustainability',
        text: 'Traceable alignment with Tunisia NDC 3.0, STEG 2024 data, ANME efficiency stats, and ANGED waste regulation.',
      },
    ],
    promoFilm: {
      badge: 'OFFICIAL STARTUP FILM · SFAX BaaS',
      title: 'DimaEnergy Promotional Film',
      description:
        'Watch how DimaEnergy eliminates unplanned downtime for Sfax bakeries, gyms, and hotels with silent <20 ms switchover and 24/7 digital supervision.',
      downloadBtn: 'Download MP4 Video',
      heroLinkLabel: 'Watch Promotional Film',
    },
  },
  tunisia: {
    eyebrow: '12 · Tunisian Market & Regional Rollout',
    headline: 'Rooted in Sfax. Built to scale across Tunisia.',
    subhead:
      'Phase 1 focuses tightly on high-density Sfax commercial zones via direct B2B demos and refrigeration/electrical prescribers before expanding along Tunisia’s economic coastal belt.',
    phases: [
      {
        phase: 'Phase 1 · Beachhead',
        region: 'Sfax',
        status: 'ACTIVE LAUNCH FOCUS',
        detail:
          'Direct field demos across 5 commercial corridors + local frigoristes & electricians prescriber network (300 DT/client commission hypothesis).',
      },
      {
        phase: 'Phase 2 · Sahel Expansion',
        region: 'Sousse & Monastir',
        status: 'PLANNED EXPANSION',
        detail:
          'Replicate hospitality, pastry, and fitness density playbook across Tunisia’s coastal tourism and commercial hubs.',
      },
      {
        phase: 'Phase 3 · Capital Scale',
        region: 'Greater Tunis',
        status: 'FUTURE HORIZON',
        detail:
          'Scale multi-unit commercial fleets and institutional BaaS leasing channels across Grand Tunis.',
      },
    ],
    corridorsTitle: 'Sfax Phase 1 Priority Corridors',
    prescriberNote:
      'Channel hypothesis: Direct B2B field demos + geo-targeted digital demos (<20 ms cutover) + refrigeration/electrical prescribers + prospective leasing partners (TLF, Attijari).',
  },
  sources: {
    eyebrow: '13 · Research, References & Transparency',
    headline: 'Every external statistic is traceable.',
    subhead:
      'Institutional Tunisian sources and UNFCCC climate filings supporting the national energy context. No unverified claims or invented endorsements.',
    groups: [
      { topic: 'Energy & Ecological Transition', sourceIds: ['ndc3', 'snte'] },
      { topic: 'Electricity & Grid Carbon Reference', sourceIds: ['steg2024'] },
      { topic: 'Energy Efficiency in Buildings', sourceIds: ['anme'] },
      { topic: 'Battery Waste & Environmental Responsibility', sourceIds: ['anged'] },
    ],
    openLink: 'Open Source',
  },
  contact: {
    eyebrow: '14 · Start Your Continuity Plan',
    headline: 'Keep your business running. Make energy work smarter.',
    subhead:
      'Discover how DimaEnergy can protect your critical equipment and make your energy infrastructure more resilient.',
    locationLabel: 'Initial Market Hub',
    locationValue: 'Sfax, Tunisia',
    emailLabel: 'Contact Email (Placeholder)',
    emailValue: 'contact@dimaenergy.tn',
    whatsappLabel: 'WhatsApp Pilot Line (Prototype)',
    whatsappValue: '+216 00 000 000',
    promoHighlightTitle: 'Sfax Early-Adopter Pilot Offer',
    promoHighlightBody:
      'Sign up to unlock a complimentary on-site critical-circuit assessment in Sfax and lock proposed annual-equivalent launch rates (prototype incentive).',
    openPromoBtn: 'View Pilot Offer Pass',
    form: {
      name: 'Full Name',
      namePlaceholder: 'e.g. Karim Ben Salah…',
      businessName: 'Business Name',
      businessPlaceholder: 'e.g. Pâtisserie / Club / Hôtel…',
      category: 'Business Category',
      corridor: 'Zone / City',
      email: 'Business Email',
      emailPlaceholder: 'you@business.tn…',
      phone: 'Phone / WhatsApp',
      phonePlaceholder: '+216 XX XXX XXX…',
      preferredPack: 'Preferred Configuration',
      message: 'Critical equipment to protect',
      messagePlaceholder: 'e.g. 2 cold rooms, 3 display fridges, POS & router…',
      submitBtn: 'Request Demo & Claim Pilot Pass',
      submittingBtn: 'Preparing confirmation…',
      prototypeDisclaimer:
        'Prototype notice: Submitting this form triggers a simulated confirmation pass locally — no live backend email or contract is executed.',
      successTitle: 'Demo Request Simulated Successfully',
      successBody:
        'Thank you! In a live deployment, Med Salim & Nour’s Sfax field engineering team would schedule your critical-circuit assessment.',
      resetBtn: 'Submit another inquiry',
    },
  },
  promoModal: {
    badge: 'SFAX PHASE 1 · PILOT LAUNCH INCENTIVE',
    title: 'Unlock Your Priority Sfax Energy Audit',
    subtitle:
      'Sign up for a DimaEnergy demo today to receive a complimentary vital-circuit feasibility audit and reserve annual-equivalent BaaS pricing (prototype offer).',
    perks: [
      'Free critical-circuit load & surge vulnerability mapping in Sfax',
      'Annual commitment rate lock preview (from 520 DT/mo eq. HT)',
      'Zero hardware CAPEX — priority Phase 1 pilot slot reservation',
    ],
    disclaimer:
      'Illustrative early-adopter startup promotion for prototype demonstration; subject to site feasibility and pilot availability.',
    claimBtn: 'Claim Offer & Request Demo',
    whatsappBtn: 'Open Direct Contact Section',
    dismissBtn: 'Continue exploring',
    floatingTrigger: 'Pilot Audit Offer',
    submittedTitle: 'Pilot Pass Reserved (Prototype)',
    submittedPassCode: 'SFAX-PILOT-2026',
  },
  chatbot: {
    launcherLabel: 'DimaBot · Ask & Shape',
    title: 'DimaBot · Energy Advisor',
    subtitle: 'Answers + 60s Discovery',
    tabs: {
      chat: 'Guide & FAQ',
      survey: '60s Survey',
      saved: 'Saved Data',
    },
    welcomeMessage:
      'Hi! I’m DimaBot. Want to see how DimaEnergy keeps cold rooms, POS, cardio, or reception running during STEG cuts—or share 4 quick insights to shape our Sfax launch?',
    welcomeFollowup: 'Pick a common founder/client question below or start the quick discovery check:',
    startSurveyCta: 'Answer 4 Quick Questions (Unlock Fit)',
    inputPlaceholder: 'Ask about pricing, <20 ms switchover, diesel vs BaaS…',
    sendAria: 'Send message',
    faqChips: [
      {
        id: 'how',
        question: 'How does DimaEnergy work during a STEG cut?',
        answer:
          'We install a silent wall-mounted cabinet (hybrid inverter + LiFePO4 battery) wired to your vital circuits. When STEG drops or spikes, it switches in <20 ms for ~1.5–2h target autonomy—so POS, Wi-Fi, cold rooms, or reception never reboot.',
      },
      {
        id: 'cost',
        question: 'How much does it cost vs solar or diesel?',
        answer:
          'Unlike 15,000–35,000 DT cash for solar+batteries or noisy urban diesel generators, DimaEnergy uses 0 DT hardware CAPEX: proposed plans run 590 DT/mo (Essentiel 5 kW), 950 DT/mo (Pro 8 kW), or 1,450 DT/mo (Intense 12 kW 3-ph) HT + one-time install (1,200–2,200 DT).',
      },
      {
        id: 'sla',
        question: 'What if the battery or inverter needs maintenance?',
        answer:
          'Maintenance, 24/7 cellular supervision, WhatsApp alerts (outage, cold-chain, overnight waste), and battery replacement are all included under a proposed <4h target SLA.',
      },
      {
        id: 'tenant',
        question: 'I rent my shop with no roof access — can I use it?',
        answer:
          'Yes! Because there are no mandatory rooftop panels and the compact wall-mounted unit connects to your vital subpanel, it is built for urban ground-floor tenants and is relocatable.',
      },
    ],
    survey: {
      intro:
        'Help Nour & Med Salim refine DimaEnergy! Every answer is saved to our startup discovery log and gives you a tailored pack recommendation.',
      stepLabels: ['1. Activity', '2. Pain & Current Fix', '3. Budget (WTP)', '4. Finish'],
      qBusiness: 'Which type of business do you operate (or represent)?',
      businessOptions: [
        'Pastry Shop / Restaurant',
        'Private Gym / Fitness Club',
        'Urban Hotel / Guesthouse',
        'Clinic / Pharmacy / Office',
      ],
      qProblem: 'What electricity issue hurts your operations the most?',
      problemOptions: [
        'Summer STEG cuts (11h–18h) stopping sales',
        'Voltage surges damaging cold rooms / motors',
        'Both cuts & surges threatening stock / POS',
        'High diesel noise or 15k–35k DT solar cost',
      ],
      qAlternative: 'How are you handling power interruptions today?',
      alternativeOptions: [
        'Nothing yet — we lose service during cuts',
        'Diesel generator (noise/fuel/10–30s delay)',
        'Small IT UPS (only 5–15 min runtime)',
        'Solar + battery or monitoring only',
      ],
      qAlternativePain: 'What frustrates you most about that setup (optional)?',
      alternativePainPlaceholder: 'e.g. Fuel smell, POS rebooting, battery died after 1 year…',
      qBudget: 'How much monthly budget (DT HT) would feel fair for zero-cut peace of mind?',
      budgetOptions: [
        'Under 500 DT / month',
        '500 – 800 DT / month',
        '800 – 1,200 DT / month',
        '1,200+ DT / month (Three-phase / Heavy)',
      ],
      qContact: 'Optional: Leave your details to reserve a free Sfax Pilot Audit',
      contactNamePlaceholder: 'Your name (optional)…',
      contactBusinessPlaceholder: 'Business name & city (e.g. Sfax)…',
      contactInfoPlaceholder: 'WhatsApp phone or email (optional)…',
      submitBtn: 'Save Insights & Get Recommendation',
      submitting: 'Saving response…',
      skipContactHint: 'Anonymous submissions are equally welcome and saved for product R&D.',
      successTitle: 'Thank you — Discovery Insight Saved!',
      successRecommendation: 'Recommended DimaEnergy configuration:',
      successSavedNote:
        'Saved permanently to our local discovery dataset (E:\\Dima energy\\data\\discovery-responses.json).',
      restartSurvey: 'Submit another response',
    },
    savedVault: {
      title: 'Saved Customer Discovery Log',
      empty: 'No discovery responses saved yet. Complete the 60s Survey or Contact Form to record real insights!',
      exportJson: 'Export JSON',
      exportCsv: 'Export CSV',
      totalPrefix: 'Total saved insights:',
      budgetLabel: 'WTP Budget',
      altLabel: 'Current Alt',
    },
  },
  footer: {
    tagline: 'Powering business continuity. Building a smarter energy future.',
    academicNote:
      'DimaEnergy Entrepreneurship Prototype — Med Salim Gharsellaoui & Nour Abed (I3 Data Engineering). Built strictly from Lean Canvas hypotheses and verifiable institutional research.',
    rights: '© 2026 DimaEnergy Project · Sfax, Tunisia',
  },
};
