import type { Dictionary } from './types';

export const fr: Dictionary = {
  meta: {
    title: 'DimaEnergy — Batterie-as-a-Service silencieuse pour les entreprises en Tunisie',
    description:
      'Armoire murale LiFePO4, bascule auto < 20 ms, protection surtensions et supervision 24/7 à Sfax, Tunisie — sans achat matériel initial.',
  },
  nav: {
    home: 'Accueil',
    solution: 'Solution',
    technology: 'Technologie',
    impact: 'Impact',
    positioning: 'Positionnement',
    pricing: 'Tarifs',
    about: 'À propos',
    contact: 'Contact',
    requestDemo: 'Demander une Démo',
    pilotOfferBadge: 'Offre Pilote Sfax',
  },
  hero: {
    badge: 'Battery-as-a-Service · Phase 1 : Sfax, Tunisie',
    headlineStart: 'Votre activité ne s’arrête jamais.',
    headlineAccent: 'Votre énergie non plus.',
    subtext:
      'DimaEnergy protège les établissements vitaux de Tunisie grâce à une batterie de secours silencieuse et intelligente — sans investissement matériel initial.',
    ctaPrimary: 'Découvrir la Solution',
    ctaSecondary: 'Demander une Démo',
    trustStrip: [
      { label: 'Secours silencieux', sub: 'Zéro bruit ni fumée diesel' },
      { label: 'Bascule automatique', sub: 'Transfert cible < 20 ms' },
      { label: 'Technologie LiFePO4', sub: 'Autonomie cible 1,5–2h' },
      { label: 'Supervision 24/7', sub: 'Alertes WhatsApp & SLA cible < 4h' },
    ],
    assumptionNote:
      'Rendu 3D conceptuel illustratif — spécifications basées sur les hypothèses du Lean Canvas.',
    renderBadge: 'CONCEPT 3D ILLUSTRATIF · GLISSER POUR PIVOTER',
    explodeToggle: 'Vue Éclatée',
    assembleToggle: 'Assembler l’Armoire',
  },
  problem: {
    eyebrow: '01 · Le Problème des Coupures',
    headline: 'Quand l’électricité coupe, votre activité doit continuer.',
    subhead:
      'Lors des délestages estivaux STEG (1–2h entre 11h et 18h) et des surtensions toute l’année, les commerces urbains à Sfax subissent pertes de chiffre d’affaires, casse matériel et impasses techniques.',
    threePains: [
      {
        title: 'Délestages STEG en plein service',
        detail:
          'Les coupures estivales entre 11h et 18h interrompent l’activité aux heures de pointe, provoquant perte de CA et rupture de la chaîne du froid.',
      },
      {
        title: 'Surtensions et chutes de tension',
        detail:
          'L’instabilité réseau toute l’année endommage compresseurs frigorifiques, tapis cardio, caisses (POS) et équipements électroniques.',
      },
      {
        title: 'Blocage CAPEX et contraintes urbaines',
        detail:
          'Les groupes diesel sont bruyants et interdits en ville ; le solaire + batteries exige 15 000–35 000 DT comptant (impossible pour locataires).',
      },
    ],
    scenariosTitle: 'Scénarios Opérationnels Interactifs',
    scenarios: {
      pastry: {
        tab: 'Restaurants & Pâtisseries',
        headline: 'Vitrines réfrigérées, chambres froides & caisses en plein service',
        risks: [
          'Montée en température des chambres froides menaçant les stocks (1–2h)',
          'Arrêt des caisses (POS), TPE et Wi-Fi bloquant les encaissements',
          'Risque sur les compresseurs lors des pics de retour réseau STEG',
          'Impossibilité d’installer un groupe diesel bruyant près de l’alimentaire',
        ],
        defaultCustomers: 38,
        defaultTicketDt: 22,
        defaultSpoilageDt: 280,
      },
      gym: {
        tab: 'Salles de Sport Privées',
        headline: 'Tapis cardio, contrôle d’accès, accueil & éclairage intérieur',
        risks: [
          'Arrêt brutal des tapis cardio et équipements motorisés en séance',
          'Tourniquets de contrôle d’accès et logiciel d’accueil hors service',
          'Coupure d’éclairage dégradant le confort et la sécurité des adhérents',
          'Nuisances sonores et vibrations incompatibles en salle fermée',
        ],
        defaultCustomers: 45,
        defaultTicketDt: 18,
        defaultSpoilageDt: 160,
      },
      hotel: {
        tab: 'Hôtels Urbains',
        headline: 'Réception PMS, infrastructure IT & froid cuisine critique',
        risks: [
          'Le délai de 10–30 s d’un groupe diesel coupe PMS, Wi-Fi et réception',
          'Vulnérabilité du froid cuisine lors des pointes de température',
          'Dégradation de l’expérience client lors des arrivées de l’après-midi',
          'CAPEX lourd pour sécuriser un bâtiment hôtelier entier',
        ],
        defaultCustomers: 24,
        defaultTicketDt: 85,
        defaultSpoilageDt: 340,
      },
    },
    calc: {
      title: 'Estimateur Illustratif du Coût de Coupure',
      badge: 'ESTIMATION ILLUSTRATIVE · NON CONTRACTUELLE',
      categoryLabel: 'Catégorie d’établissement',
      customersLabel: 'Clients affectés par coupure (estimé)',
      ticketLabel: 'Panier moyen par client (DT)',
      durationLabel: 'Durée de la coupure (heures)',
      spoilageLabel: 'Pertes stock / stress matériel estimés (DT)',
      hoursUnit: 'h',
      dtUnit: 'DT',
      resultLabel: 'Exposition illustrative sur 1 coupure',
      annualizedLabel: 'Sur 18 événements estivaux / an (illustratif)',
      disclaimer:
        'Calculateur de scénario illustratif basé sur vos paramètres pour évaluer le risque opérationnel. Ne constitue pas une économie garantie ou mesurée.',
      prefillCta: 'Protéger ces Circuits — Demander une Démo',
    },
  },
  showcase: {
    eyebrow: '02 · Découvrir DimaEnergy',
    headline: 'Votre nouveau filet de sécurité énergétique.',
    subhead:
      'Une armoire murale silencieuse associant onduleur hybride et batterie LiFePO4 raccordée sur vos circuits vitaux — en abonnement mensuel supervisé 24/7.',
    hotspotsTitle: 'Inspecter les 5 Couches Architecturales',
    hotspots: {
      inverter: {
        code: '01',
        title: 'Onduleur Hybride Intelligent',
        summary:
          'Étage bidirectionnel gérant la conversion AC/DC, la synchronisation réseau et la régulation active de tension.',
        spec: 'Configurations 5 kW / 8 kW / 12 kW 3-ph',
      },
      lifepo4: {
        code: '02',
        title: 'Bloc Batterie Modulaire LiFePO4',
        summary:
          'Stockage lithium fer phosphate haute cyclabilité, silencieux en intérieur, ciblant 1,5–2h d’autonomie sur circuits vitaux.',
        spec: 'Capacités 5 kWh / 10 kWh / 15 kWh',
      },
      switchover: {
        code: '03',
        title: 'Bascule Automatique (< 20 ms)',
        summary:
          'Commutation statique sous 20 millisecondes évitant tout redémarrage des caisses POS, routeurs, tapis cardio ou régulateurs froid.',
        spec: 'Transfert cible < 20 ms',
      },
      subpanel: {
        code: '04',
        title: 'Tableau Circuits Vitaux Dédié',
        summary:
          'Isole les charges critiques (chambres froides, POS, réception IT, éclairage) des charges lourdes non prioritaires avec protection surtensions.',
        spec: 'Protection active tension & surtensions',
      },
      telemetry: {
        code: '05',
        title: 'Passerelle IoT & Alertes WhatsApp 24/7',
        summary:
          'Télémétrie SIM/cloud surveillant coupures, niveau de charge, dérive froid, gaspillage nocturne et déclenchant le SLA cible < 4h.',
        spec: 'SIM/Cloud + Alertes WhatsApp',
      },
    },
    cycleTitle: 'Simulation du Cycle en 4 États',
    modes: {
      normal: {
        label: '01 · Réseau Normal',
        badge: 'RÉSEAU STEG STABLE',
        title: 'Le réseau alimente vos circuits sous protection active',
        description:
          'La STEG alimente les circuits vitaux via la protection surtension DimaEnergy tout en maintenant la réserve LiFePO4 autour de 96 %.',
        flowNote: 'STEG → Protection Active → Circuits Vitaux (Maintien charge)',
      },
      outage: {
        label: '02 · Coupure (<20 ms)',
        badge: 'COUPURE STEG DÉTECTÉE',
        title: 'Isolation instantanée et bascule statique < 20 ms',
        description:
          'Lors d’une coupure ou chute brutale, l’onduleur isole le réseau STEG et bascule sur LiFePO4 en moins de 20 ms sans coupure POS ou Wi-Fi.',
        flowNote: 'STEG Isolée → Bascule < 20 ms → Alerte WhatsApp envoyée',
      },
      backup: {
        label: '03 · Secours Batterie',
        badge: 'SECOURS SILENCIEUX LiFePO4',
        title: '1,5–2h de continuité silencieuse sur circuits vitaux',
        description:
          'Alimentation sinusoïdale propre maintenant chambres froides, vitrines, accueil ou cardio en service avec estimation temps restant en direct.',
        flowNote: 'Batterie LiFePO4 → Onduleur Hybride → Charges Vitales',
      },
      restoration: {
        label: '04 · Retour Réseau',
        badge: 'STEG RÉTABLIE & RECHARGE',
        title: 'Vérification anti-surtension et recharge contrôlée',
        description:
          'Une fois la tension STEG stabilisée hors zone de pic, DimaEnergy resynchronise et recharge la batterie automatiquement pour le prochain cycle.',
        flowNote: 'Tension Vérifiée → Resynchronisation → Recharge LiFePO4',
      },
    },
  },
  howItWorks: {
    eyebrow: '03 · Déploiement Opérationnel',
    headline: 'De l’audit énergétique à la continuité autonome.',
    subhead:
      'Aucun achat d’équipement lourd. DimaEnergy et nos partenaires locaux frigoristes/électriciens gèrent dimensionnement, câblage, supervision et maintenance.',
    steps: [
      {
        number: '01',
        title: 'Évaluation Énergétique',
        description:
          'Audit sur site à Sfax pour identifier vos circuits critiques (froid, POS, IT réception, cardio) et écarter les charges non essentielles.',
        deliverable: 'Profil de charge & câblage vital',
      },
      {
        number: '02',
        title: 'Installation Murale',
        description:
          'Pose de l’armoire compacte reliant onduleur hybride, modules LiFePO4 et tableau circuits vitaux sans travaux lourds.',
        deliverable: 'Installation déplaçable + parasurtenseur',
      },
      {
        number: '03',
        title: 'Protection Automatique',
        description:
          'Bascule automatique < 20 ms en cas de coupure STEG et lissage continu des surtensions et micro-coupures — sans bruit ni fumée.',
        deliverable: 'Objectif 1,5–2h & continuité >= 99,5 %',
      },
      {
        number: '04',
        title: 'Supervision Continue',
        description:
          'Suivi 24/7, alertes WhatsApp (coupure, froid, gaspillage nocturne), rapport mensuel et maintenance préventive avec SLA cible < 4h.',
        deliverable: 'Remplacement batterie & SAV inclus',
      },
    ],
  },
  pricing: {
    eyebrow: '04 · Technologie & Configurations',
    headline: 'Un OPEX mensuel prévisible. Zéro achat matériel.',
    subhead:
      'Choisissez la puissance adaptée à vos circuits critiques ou connectez un site déjà équipé à la supervision DimaCare.',
    hypothesisBanner:
      'Hypothèses tarifaires HT issues du Lean Canvas — à valider par audit terrain.',
    billingMonthly: 'Facturation Mensuelle',
    billingAnnual: 'Engagement Annuel',
    annualSaveTag: 'Équivalent réduit',
    perMonth: 'DT / mois HT',
    annualEqNote: 'équivalent mensuel annuel',
    installPrefix: 'Frais d’installation (one-shot) :',
    recommendedBadge: 'LE PLUS POLYVALENT · PRO',
    addonBadge: 'SUPERVISION SITE ÉQUIPÉ',
    threePhaseBadge: 'TRIPHASÉ',
    selectCta: 'Choisir ce Pack',
    autonomyCaveat:
      'Note : La durée réelle d’autonomie (objectif 1,5–2h) dépend directement des équipements raccordés et des conditions d’exploitation.',
    tiers: {
      essentiel: {
        name: 'Pack Essentiel',
        specsLabel: 'Onduleur 5 kW · 5 kWh LiFePO4',
        profile: 'Cafés, pâtisseries de proximité, caisses (POS) & vitrines froides',
        features: [
          'Bascule auto < 20 ms sur circuits vitaux',
          'Protection active tension et surtensions STEG',
          'Supervision 24/7 + alertes WhatsApp coupure',
          'Maintenance & remplacement batterie inclus',
        ],
      },
      pro: {
        name: 'Pack Pro',
        specsLabel: 'Onduleur 8 kW · 10 kWh LiFePO4',
        profile: 'Pâtisseries complètes, restaurants & salles de sport privées',
        features: [
          'Couvre chambres froides / zones cardio & POS',
          'Bascule < 20 ms + régulation active continue',
          'Alertes WhatsApp (coupure, froid, gaspillage nocturne)',
          'SLA cible prioritaire < 4h & remplacement inclus',
        ],
      },
      intense: {
        name: 'Pack Intense',
        specsLabel: '12 kW Triphasé · 15 kWh LiFePO4',
        profile: 'Hôtels urbains, cuisines professionnelles 3-ph & grands clubs',
        features: [
          'Continuité triphasée pour circuits vitaux exigeants',
          'Réception PMS, IT, chambres froides & cuisine critique',
          'Rapport mensuel détaillé énergie & incidents réseau',
          'Contrat déplaçable + maintenance SLA cible < 4h',
        ],
      },
      dimacare: {
        name: 'DimaCare',
        specsLabel: 'Sites Déjà Équipés',
        profile: 'Établissements possédant déjà un onduleur/batterie compatible',
        features: [
          'Rétrofit télémétrie IoT & supervision 24/7',
          'Alertes WhatsApp & suivi gaspillage nocturne',
          'Maintenance préventive & support SLA cible < 4h',
          'Mise en service 600 DT · 190 DT/mois HT',
        ],
      },
    },
    comparisonTitle: 'Comparatif Technique & Commercial',
    comparisonHeaders: {
      feature: 'Caractéristique / Service',
      essentiel: 'Essentiel',
      pro: 'Pro',
      intense: 'Intense',
      dimacare: 'DimaCare',
    },
    comparisonRows: [
      {
        label: 'Puissance Onduleur',
        values: {
          essentiel: '5 kW (Mono)',
          pro: '8 kW (Mono)',
          intense: '12 kW (Triphasé)',
          dimacare: 'Matériel client',
        },
      },
      {
        label: 'Capacité Batterie LiFePO4',
        values: {
          essentiel: '5 kWh',
          pro: '10 kWh',
          intense: '15 kWh',
          dimacare: 'Matériel client',
        },
      },
      {
        label: 'Frais d’installation (one-shot)',
        values: {
          essentiel: '1 200 DT',
          pro: '1 600 DT',
          intense: '2 200 DT',
          dimacare: '600 DT',
        },
      },
      {
        label: 'Abonnement Mensuel (HT)',
        values: {
          essentiel: '590 DT/mois',
          pro: '950 DT/mois',
          intense: '1 450 DT/mois',
          dimacare: '190 DT/mois',
        },
      },
      {
        label: 'Équivalent Mensuel Annuel',
        values: {
          essentiel: '520 DT/mois éq.',
          pro: '850 DT/mois éq.',
          intense: '1 280 DT/mois éq.',
          dimacare: '—',
        },
      },
      {
        label: 'Maintenance & Remplacement Batterie',
        values: {
          essentiel: 'Inclus',
          pro: 'Inclus',
          intense: 'Inclus',
          dimacare: 'Maintenance SLA',
        },
      },
      {
        label: 'Profil Cible',
        values: {
          essentiel: 'Pâtisserie / POS',
          pro: 'Resto / Pâtisserie / Gym',
          intense: 'Hôtel / Cuisine 3-ph',
          dimacare: 'Déjà équipé',
        },
      },
    ],
  },
  industries: {
    eyebrow: '05 · Solutions Sectorielles',
    headline: 'Des métiers différents. Un même besoin : la continuité.',
    subhead:
      'Conçu pour les établissements urbains à forte criticité électrique à Sfax où 90 minutes de coupure l’après-midi coûtent stock, matériel et réputation.',
    prospectiveBadge: 'CIBLE EARLY ADOPTER PROSPECTIVE · NON CLIENT SIGNÉ',
    sampleConfigLabel: 'Configuration type illustrative',
    ctaLabel: 'Simuler ce Secteur',
    cards: {
      pastry: {
        title: 'Restaurants & Pâtisseries',
        prospectName: 'Pâtisserie Dammak (Sfax)',
        prospectZone: 'Cible Phase 1 · Sfax',
        jtbdBefore:
          'Vitrines réfrigérées, chambres froides et caisses exposées aux coupures estivales 11h–18h et surtensions STEG.',
        jtbdAfter:
          'Continuité silencieuse 1,5–2h protégeant le froid, maintenant les encaissements et envoyant des alertes froid sur WhatsApp.',
        equipment: 'Onduleur 8 kW + 10 kWh LiFePO4 + Tableau Froid/POS',
        recommendedPack: 'Pack Pro · 950 DT/mois HT',
        recommendedPackId: 'pro',
        accentLabel: 'CHAÎNE DU FROID & CAISSES',
      },
      gym: {
        title: 'Salles de Sport Privées',
        prospectName: 'Salle de sport Omega (Sfax)',
        prospectZone: 'Cible Phase 1 · Sfax',
        jtbdBefore:
          'Tapis cardio, éclairage, contrôle d’accès et réception vulnérables aux coupures — sans possibilité de groupe diesel bruyant.',
        jtbdAfter:
          'Armoire murale silencieuse sécurisant accueil, accès, éclairage et circuits cardio prioritaires sans gaz d’échappement.',
        equipment: 'Onduleur 8 kW + 10 kWh LiFePO4 + Parasurtenseur',
        recommendedPack: 'Pack Pro · 950 DT/mois HT',
        recommendedPackId: 'pro',
        accentLabel: 'CONTINUITÉ INTÉRIEURE SILENCIEUSE',
      },
      hotel: {
        title: 'Hôtels Urbains',
        prospectName: 'Hôtel Borj Dhiafa (Rte Soukra, Sfax)',
        prospectZone: 'Cible Phase 1 · Sfax',
        jtbdBefore:
          'Le délai de 10–30 s d’un groupe électrogène coupe réception, PMS et routeurs pendant que le froid cuisine subit les pics STEG.',
        jtbdAfter:
          'Bascule instantanée < 20 ms préservant l’IT réception et le froid cuisine critique sur installation triphasée sécurisée.',
        equipment: 'Onduleur 12 kW 3-ph + 15 kWh LiFePO4 + Passerelle IoT',
        recommendedPack: 'Pack Intense · 1 450 DT/mois HT',
        recommendedPackId: 'intense',
        accentLabel: 'TRIPHASÉ PMS & FROID CUISINE',
      },
    },
  },
  impact: {
    eyebrow: '06 · Empreinte Carbone & Durabilité',
    headline: 'Une énergie fiable. Un avenir plus responsable.',
    subhead:
      'La résilience énergétique n’est qu’une partie de la transition. La manière dont nous produisons, stockons et gérons l’énergie compte tout autant.',
    contextTitle: 'Contexte Énergétique & Climatique Institutionnel en Tunisie',
    sourceLabel: 'Source',
    publishedLabel: 'Réf',
    contextNote:
      'Note : Ces chiffres reflètent des objectifs et mesures nationaux officiels — jamais présentés comme des réalisations propres à DimaEnergy.',
    sourceCards: {
      ndc3: {
        title: 'Objectifs d’Intensité Carbone · CDN 3.0 Tunisie',
        context:
          'Soumise à la CCNUCC (avril 2026) : réduction de l’intensité carbone de -46,4 % d’ici 2030 et de -62 % d’ici 2035 par rapport à 2010.',
      },
      steg2024: {
        title: 'Intensité Carbone des Centrales STEG',
        context:
          'Intensité déclarée des centrales STEG en 2024 (418,9 gCO2eq/kWh). Affichée comme indicateur de référence, et non comme facteur complet de cycle de vie.',
      },
      anme: {
        title: 'Part des Bâtiments dans l’Énergie',
        context:
          'Selon l’ANME, le secteur des bâtiments représente environ 27 % de la consommation énergétique finale de la Tunisie.',
      },
      snte: {
        title: 'Stratégie Nationale de Transition Écologique',
        context:
          'Feuille de route du Ministère de l’Environnement vers l’économie circulaire, la sobriété et la résilience climatique (2035–2050).',
      },
    },
    calculator: {
      headline: 'Évaluer l’impact environnemental de votre secours énergétique.',
      subhead:
        'Comparez un scénario de référence groupe diesel face à un système DimaEnergy selon le mix réseau et l’apport solaire éventuel.',
      scenarioATitle: 'Scénario A · Groupe Diesel Conventionnel',
      scenarioBTitle: 'Scénario B · Système de Secours DimaEnergy',
      outageHoursYear: 'Heures de secours annuelles substituées (h/an)',
      avgLoadKw: 'Charge vitale moyenne protégée (kW)',
      gridFactorLabel: 'Périmètre du facteur d’émission réseau',
      gridFactorPlantOption: '418,9 gCO2eq/kWh (Référence centrales STEG 2024)',
      gridFactorFullOption: '558,0 gCO2e/kWh (Sensibilité consommation + amont/pertes)',
      solarShareLabel: 'Part d’énergie solaire dans la recharge (%)',
      baselineLabel: 'Scénario A · Émissions directes diesel',
      proposedLabel: 'Scénario B · Émissions liées à la recharge',
      deltaLabel: 'Écart opérationnel estimé',
      avoidedTag: 'Émissions opérationnelles estimées inférieures au diesel de référence',
      noReductionTag:
        'Aucune réduction garantie : une recharge 100 % réseau n’est pas automatiquement décarbonée sans apport solaire ou substitution diesel.',
      lcaNoteTitle: 'Transparence ACV Batterie & Données Incomplètes',
      lcaNoteBody:
        'Une batterie rechargée uniquement sur un réseau fossile n’est pas automatiquement un outil de décarbonation. Les émissions de fabrication et fin de vie LiFePO4 sont indiquées comme incomplètes tant que des facteurs ACV fabricants et filières locales vérifiés ne sont pas intégrés.',
      methodologyLabel: 'Hypothèses & Méthodologie',
      methodologyBody:
        'Référence diesel : 0,40 L/kWh × 2,68 kgCO2e/L (combustion directe ~1,07 kgCO2e/kWh fourni). L’intensité opérationnelle DimaEnergy utilise (kWh secours × (1 − % Solaire)) × facteur réseau retenu (rendement aller-retour 88 %). Aucune allégation de neutralité carbone.',
    },
    roadmapTitle: 'Feuille de Route Environnementale (4 Piliers)',
    roadmapNote:
      'La collecte et le recyclage des batteries sont présentés comme un engagement de développement conforme au cadre ANGED (Loi 96-41 & Décret 2005-3395) jusqu’à contractualisation d’un partenaire agréé.',
    pillars: [
      {
        code: 'Pilier 01',
        title: 'Préparation à l’Intégration Solaire',
        body: 'Architecture hybride prête à accueillir des panneaux solaires lorsque la toiture, le bail locatif et la faisabilité technique le permettent.',
        status: 'Architecture prête',
      },
      {
        code: 'Pilier 02',
        title: 'Intelligence & Sobriété Énergétique',
        body: 'Suivi continu et alertes WhatsApp de gaspillage nocturne pour aider chaque gérant à réduire sa consommation inutile hors horaires.',
        status: 'Inclus dans l’offre',
      },
      {
        code: 'Pilier 03',
        title: 'Durée de Vie Prolongée des Équipements',
        body: 'Maintenance préventive, suivi santé des cellules LiFePO4 et protection tension protégeant aussi les compresseurs clients.',
        status: 'Couvert par le SLA',
      },
      {
        code: 'Pilier 04',
        title: 'Filière Responsable Fin de Vie Batterie',
        body: 'Engagement de traçabilité par numéro de série et partenariat futur avec opérateurs agréés ANGED / Eco-Batterie avant passage à l’échelle.',
        status: 'Engagement en développement',
      },
    ],
  },
  positioning: {
    eyebrow: '07 · Matrice de Positionnement Concurrentiel',
    headline: 'Pourquoi DimaEnergy occupe une position unique.',
    subhead:
      'Cliquez sur chaque solution du quadrant pour analyser les hypothèses qualitatives d’investissement, de continuité et de contraintes opérationnelles.',
    hypothesisTag: 'HYPOTHÈSE DE POSITIONNEMENT QUALITATIF · VALIDATION TERRAIN EN COURS',
    axisXLow: 'Investissement Initial Faible',
    axisXHigh: 'Investissement Initial Élevé',
    axisYLow: 'Faible Continuité d’Activité',
    axisYHigh: 'Forte Continuité d’Activité',
    clickPrompt: 'Cliquez sur un nœud pour inspecter',
    fields: {
      investment: 'Investissement Initial',
      continuity: 'Capacité de Secours',
      autonomy: 'Autonomie',
      noiseOps: 'Bruit & Contraintes Terrain',
      maintenance: 'Maintenance',
      ownership: 'Modèle de Propriété',
      pros: 'Avantages',
      limits: 'Limites',
    },
    competitors: {
      monitoring: {
        name: 'Monitoring IoT Seul',
        shortName: 'Monitoring IoT',
        examples: 'Ex. Wattnow, BWS (références Lean Canvas)',
        investment: 'Capteurs + abonnement logiciel modéré',
        continuity: '0 W fourni en cas de coupure réseau',
        autonomy: 'Aucune — mesure sans alimentation de secours',
        noiseOps: 'Silencieux, passif',
        maintenance: 'Abonnement SaaS & maintenance capteurs',
        ownership: 'Achat capteurs / SaaS',
        pros: ['Visibilité en temps réel', 'Alertes de consommation'],
        limits: ['Fournit 0 W lors des coupures STEG', 'Chambres froides et caisses s’arrêtent'],
      },
      ups: {
        name: 'Onduleurs IT Classiques (UPS)',
        shortName: 'Onduleur UPS IT',
        examples: 'Ex. APC, Socomec',
        investment: 'Achat unitaire modéré',
        continuity: 'Micro-secours informatique uniquement',
        autonomy: '5–15 minutes d’autonomie seulement',
        noiseOps: 'Vieillissement rapide des batteries plomb à la chaleur',
        maintenance: 'Remplacement batteries tous les 1–2 ans à la charge du client',
        ownership: 'Achat comptant matériel',
        pros: ['Bascule rapide IT', 'Ticket d’entrée modeste pour une caisse isolée'],
        limits: [
          'Incapable de tenir froid ou cardio pendant 1,5–2h',
          'Aucune alerte WhatsApp métier ni SLA < 4h',
        ],
      },
      diesel: {
        name: 'Groupes Électrogènes Diesel',
        shortName: 'Groupe Diesel',
        examples: 'Ex. Parenin, Ingco',
        investment: 'CAPEX important + logistique carburant',
        continuity: 'Délai de transfert 10–30 s (coupe POS & Wi-Fi)',
        autonomy: 'Liée au stockage carburant & ravitaillement',
        noiseOps: 'Bruit et fumées interdits en ville / zones denses',
        maintenance: 'Vidanges, filtres et pannes mécaniques fréquentes',
        ownership: 'Achat matériel + carburant volatil',
        pros: ['Autonomie longue si espace extérieur et carburant', 'Forte puissance de pointe'],
        limits: [
          'Coupure de 10–30 s faisant redémarrer caisses, box et PMS',
          'Inadapté aux commerces urbains et locaux locatifs',
        ],
      },
      solar: {
        name: 'Achat Comptant Solaire + Batterie',
        shortName: 'Solaire + Batterie',
        examples: 'Ex. Tech Solaire, Watany',
        investment: '15 000–35 000 DT comptant',
        continuity: 'Bonne si correctement dimensionnée',
        autonomy: 'Plusieurs heures selon parc batteries',
        noiseOps: 'Exige accès toiture — impossible pour locataires sans toit',
        maintenance: 'Garanties et remplacement batteries à charge du client',
        ownership: 'Achat CAPEX lourd (batteries hors PROSOL)',
        pros: ['Production renouvelable diurne', 'Actif long terme si propriétaire des murs'],
        limits: [
          'Ticket comptant prohibitif (15k–35k DT)',
          'Batteries hors PROSOL ; bloquant pour commerçants locataires',
        ],
      },
      dimaenergy: {
        name: 'DimaEnergy Battery-as-a-Service',
        shortName: 'DimaEnergy BaaS',
        examples: 'Modèle Tripartite Intégré (Proposé)',
        investment: '0 DT achat matériel · 1 200–2 200 DT installation',
        continuity: 'Bascule instantanée < 20 ms sur circuits vitaux',
        autonomy: 'Autonomie cible 1,5–2h calibrée sur besoins critiques',
        noiseOps: 'Silencieux, mural, déplaçable pour locataires',
        maintenance: 'Tout compris : maintenance & remplacement batterie inclus',
        ownership: 'Abonnement OPEX mensuel ou annuel garanti',
        pros: [
          'Transforme 15k–35k DT d’achat en OPEX mensuel prévisible',
          'Alertes WhatsApp, SLA cible < 4h & zéro nuisance sonore',
        ],
        limits: [
          'Dédié aux circuits vitaux (hors climatisation centrale lourde)',
          'Nécessite audit préalable et engagement d’abonnement',
        ],
      },
    },
    diffTitle: 'Pourquoi ce modèle tripartite est difficile à copier',
    diffQuote:
      '« Passer d’un achat matériel risqué à la continuité opérationnelle garantie en service. »',
    diffPoints: [
      'Modèle tripartite verrouillé : leasing matériel 48 mois + prescripteurs frigoristes/électriciens + SLA cible < 4h',
      'Coût de sortie opérationnel : tableau circuits vitaux câblé + garantie remplacement batterie 12–24 mois',
      'Données exclusives terrain : cartographie fine des micro-coupures, surtensions STEG et courbes de charge par zone à Sfax',
    ],
    tradeoffsTitle: 'Arbitrages Stratégiques Volontaires (Ce que nous NE faisons PAS)',
    tradeoffs: [
      'Pas de vente comptant isolée — nous supprimons la barrière CAPEX pour les PME',
      'Pas de surdimensionnement bâtiment entier — focus strict sur circuits vitaux rentables',
      'Pas de moteurs thermiques — zéro bruit, zéro émission urbaine directe',
    ],
  },
  businessModel: {
    eyebrow: '08 · Modèle Économique & Transparence Financière',
    headline: 'Un service énergétique pensé autour de votre entreprise.',
    subhead:
      'Modélisation financière transparente issue du Lean Canvas. Tous les indicateurs ci-dessous sont des hypothèses de projet, jamais des résultats historiques.',
    projectionTag: 'HYPOTHÈSES FINANCIÈRES DE PROJET · NON RÉALISÉ',
    customerPaysTitle: 'Ce que paie le client (HT)',
    customerPaysItems: [
      'Frais d’installation uniques : 1 200 DT (Essentiel) / 1 600 DT (Pro) / 2 200 DT (Intense)',
      'Abonnement mensuel ou annuel prévisible (590–1 450 DT/mois)',
      'Option DimaCare pour sites déjà équipés : 600 DT + 190 DT/mois',
    ],
    serviceIncludesTitle: 'Ce que couvre le service DimaEnergy',
    serviceIncludesItems: [
      'Mise à disposition onduleur hybride + batterie LiFePO4 (0 DT d’achat matériel)',
      'Câblage tableau circuits vitaux, protection tension active & système déplaçable',
      'Supervision SIM/cloud 24/7, alertes WhatsApp, SLA < 4h & remplacement batterie',
    ],
    metricsCards: {
      fixedCosts: '8 000 DT/mois de coûts fixes',
      variableCosts: '350–490 DT/client/mois (leasing 48m + SIM/maint.)',
      cac: '~600 DT CAC estimé (couvert par installation)',
      breakeven: '27 clients BaaS (objectif 19 270 DT MRR)',
    },
    simulator: {
      title: 'Simulateur Interactif de Seuil de Rentabilité',
      essentielSlider: 'Clients Essentiel actifs (590 DT/mois)',
      proSlider: 'Clients Pro actifs (950 DT/mois)',
      dimacareSlider: 'Clients DimaCare actifs (190 DT/mois)',
      mrrLabel: 'MRR Projeté (Revenu Mensuel Récurrent HT)',
      marginLabel: 'Marge sur Coûts Variables Estimée',
      fixedCostsLabel: 'Base de Coûts Fixes Mensuels',
      netResultLabel: 'Résultat Opérationnel Mensuel Simulé',
      breakevenProgress: 'Couverture de la base fixe de 8 000 DT',
      breakevenReached: 'Seuil de rentabilité atteint dans cette simulation',
      breakevenShortfall: 'Marge restante à couvrir pour atteindre 8 000 DT fixes',
      fixedBreakdownTitle: 'Détail des Coûts Fixes du Lean Canvas (8 000 DT/mois)',
      breakdownLabels: {
        founders: '2 Fondateurs',
        technician: '1 Technicien',
        workshop: 'Atelier & Stock',
        commercial: 'Commercial',
        cloud: 'Cloud & Compta',
        transport: 'Transport terrain',
      },
    },
  },
  monitoring: {
    eyebrow: '09 · Supervision Numérique & Alertes',
    headline: 'Explorez l’expérience de supervision.',
    subhead:
      'Le matériel assure le secours ; le logiciel garantit la sérénité. Simulez l’état du réseau ci-dessous pour visualiser la télémétrie et les alertes WhatsApp.',
    demoBadge: 'DONNÉES DÉMO · TÉLÉMÉTRIE SIMULÉE',
    ctaExplore: 'Explorer la Supervision',
    metrics: {
      gridStatus: 'État Réseau STEG',
      soc: 'Charge Batterie (SoC)',
      backupLeft: 'Autonomie Estimée',
      consumption: 'Charge Circuits Vitaux',
      inverterStatus: 'État Onduleur',
      voltage: 'Tension Ligne',
    },
    gridOnline: 'CONNECTÉ · STABLE',
    gridCut: 'COUPÉ · ISOLÉ',
    inverterBypass: 'Réseau Direct + Maintien',
    inverterBattery: 'Ondulation LiFePO4 (<20 ms)',
    inverterCharging: 'Recharge + Synchro',
    chartTitle: 'Profil de Puissance Vitale Simulé (kW)',
    eventsTitle: 'Journal d’Événements Système',
    whatsappTitle: 'Aperçu Alertes WhatsApp Gérant',
    whatsappMessages: {
      normal: [
        {
          time: '09:15',
          title: 'Rapport Quotidien · Site Sfax #01',
          body: 'Réseau stable à 230 V. Batterie LiFePO4 à 96 %. Circuits froid & POS alimentés (4,8 kW).',
        },
        {
          time: '23:40',
          title: 'Alerte Gaspillage Nocturne',
          body: 'Équipement secondaire resté allumé après fermeture (+1,4 kW détectés en veille).',
        },
      ],
      outage: [
        {
          time: '14:12:04',
          title: 'Coupure STEG Détectée · Protection Active',
          body: 'Tension réseau tombée à 0 V. Bascule DimaEnergy en 14 ms. Caisses, chambres froides et Wi-Fi maintenus.',
        },
        {
          time: '14:12:08',
          title: 'Autonomie Estimée',
          body: 'Charge actuelle 4,9 kW · Env. 1h 54m d’autonomie restante (SoC 95 %).',
        },
      ],
      backup: [
        {
          time: '14:58',
          title: '45 min de coupure STEG · RAS',
          body: 'Batterie à 68 % (~1h 22m restantes). Compresseurs chambre froide régulés sans alerte thermique.',
        },
      ],
      restoration: [
        {
          time: '15:31',
          title: 'Réseau STEG Rétabli · Recharge Active',
          body: 'Tension stabilisée à 231 V après 79 min de coupure. 0 seconde d’arrêt sur circuits vitaux. Recharge à 72 %.',
        },
      ],
    },
    eventsByMode: {
      normal: [
        { time: '10:42', tag: 'SYNCHRO', text: 'Tension réseau STEG nominale (230 V, 50,0 Hz)' },
        { time: '09:15', tag: 'RAPPORT', text: 'Statut matinal WhatsApp transmis au gérant' },
        { time: '02:10', tag: 'PROTECTION', text: 'Pic de tension (+14 V) filtré sans incident' },
      ],
      outage: [
        { time: '14:12:04.014', tag: 'BASCULE', text: 'Transfert achevé en 14 ms (cible < 20 ms)' },
        { time: '14:12:04.000', tag: 'COUPURE', text: 'Perte réseau STEG — relais statique ouvert' },
        { time: '14:12:06', tag: 'ALERTE', text: 'Notification WhatsApp transmise au gérant' },
      ],
      backup: [
        { time: '14:58', tag: 'TÉLÉMÉTRIE', text: 'Température cellules LiFePO4 28,4 °C · Décharge équilibrée' },
        { time: '14:35', tag: 'CHARGE', text: 'Démarrage compresseur froid absorbé (4,6 kW)' },
        { time: '14:12', tag: 'SECOURS', text: 'Continuité silencieuse active (0 dB diesel)' },
      ],
      restoration: [
        { time: '15:31', tag: 'RECHARGE', text: 'Recharge batterie engagée à 1,8 kW contrôlé' },
        { time: '15:30', tag: 'CONTRÔLE', text: 'Fenêtre de stabilité anti-surtension validée (60 s)' },
        { time: '15:29', tag: 'ALERTE', text: 'Confirmation WhatsApp de retour réseau envoyée' },
      ],
    },
  },
  founders: {
    eyebrow: '10 · Équipe Fondatrice & Histoire',
    headline: 'Porté par la nouvelle génération d’ingénieurs.',
    subhead:
      'Né d’un projet entrepreneurial en Tunisie — alliant ingénierie des données et continuité électrique concrète pour les professionnels de Sfax.',
    statementLabel: 'Déclaration des Fondateurs',
    statementQuote:
      '« Nous sommes convaincus que l’énergie fiable ne devrait pas être un privilège réservé aux entreprises capables de financer des infrastructures lourdes. En combinant ingénierie, data et modèle serviciel, nous rendons la continuité accessible et la gestion énergétique plus intelligente. »',
    projectBadge: 'Projet Académique Entrepreneurial · Tunisie',
    cards: [
      {
        name: 'Med Salim Gharsellaoui',
        role: 'Co-fondateur',
        academic: 'Étudiant Ingénierie des Données · I3',
        initials: 'SG',
        focus: [
          'Ingénierie des données & flux télémétriques',
          'Architecture de supervision intelligente',
          'Cartographie coupures & analyse énergétique',
          'Architecture produit numérique & IoT',
        ],
        bio: 'Pilote la vision technique et télémétrique de DimaEnergy, transformant les données réseau et batterie en alertes exploitables et indicateurs de continuité.',
      },
      {
        name: 'Nour Abed',
        role: 'Co-fondatrice',
        academic: 'Étudiante Ingénierie des Données · I3',
        initials: 'NA',
        focus: [
          'Ingénierie des données & développement produit',
          'Structuration BaaS & modèle économique',
          'Décision pilotée par la donnée',
          'Innovation numérique & découverte terrain',
        ],
        bio: 'Pilote la stratégie produit, la modélisation financière et la validation commerciale terrain à Sfax pour rendre l’infrastructure secours simple à adopter.',
      },
    ],
  },
  documentation: {
    eyebrow: '11 · Documentation du Projet',
    headline: 'Explorer la réflexion derrière DimaEnergy.',
    subhead:
      'Consultez ou téléchargez le Lean Canvas original en PDF utilisé comme référence unique pour ce prototype.',
    docTitle: 'DimaEnergy — Lean Canvas',
    docSector: 'Secteur : EnergyTech / CleanTech / BaaS',
    docFounders: 'Auteurs : Nour Abed & Med Salim Gharsellaoui',
    docDescription:
      'Document Lean Canvas original regroupant les segments cibles à Sfax, hypothèses problèmes STEG, tarification BaaS, alternatives concurrentes, canaux et KPIs.',
    downloadBtn: 'Télécharger le Lean Canvas PDF',
    viewBtn: 'Ouvrir le Lean Canvas',
    summaryTitle: 'Synthèse des Éléments Clés du Document',
    summaryItems: [
      {
        title: 'Modèle & Économie Unitaire',
        text: 'Convertit 15k–35k DT d’achat en abonnement 590–1 450 DT/mois ; 8 000 DT de coûts fixes ; seuil à 27 clients (20 avec DimaCare).',
      },
      {
        title: 'Configurations Produit',
        text: 'Essentiel (5 kW / 5 kWh), Pro (8 kW / 10 kWh), Intense (12 kW 3-ph / 15 kWh) et offre DimaCare pour sites déjà équipés.',
      },
      {
        title: 'Positionnement Concurrentiel',
        text: 'Comparaison face au diesel (Parenin, Ingco), solaire comptant (Tech Solaire, Watany), UPS IT (APC, Socomec) et IoT (Wattnow, BWS).',
      },
      {
        title: 'Sources & Durabilité',
        text: 'Traçabilité fondée sur CDN 3.0 Tunisie, Rapport STEG 2024, données ANME et cadre ANGED.',
      },
    ],
    promoFilm: {
      badge: 'FILM OFFICIEL · BaaS SFAX',
      title: 'Vidéo Promotionnelle DimaEnergy',
      description:
        'Découvrez en vidéo comment DimaEnergy protège les pâtisseries, salles de sport et hôtels à Sfax grâce à une bascule silencieuse < 20 ms et une supervision 24/7.',
      downloadBtn: 'Télécharger la Vidéo MP4',
      heroLinkLabel: 'Voir le Film Promotionnel',
    },
  },
  tunisia: {
    eyebrow: '12 · Marché Tunisien & Ancrage Local',
    headline: 'Ancré à Sfax. Conçu pour s’étendre en Tunisie.',
    subhead:
      'La Phase 1 cible les artères économiques denses de Sfax via prospection directe et prescripteurs frigoristes/électriciens avant le déploiement côtier.',
    phases: [
      {
        phase: 'Phase 1 · Tête de pont',
        region: 'Sfax',
        status: 'MARCHÉ INITIAL PRIORITAIRE',
        detail:
          'Démos B2B directes sur 5 axes clés + réseau de prescripteurs frigoristes & électriciens (hypothèse commission 300 DT/client).',
      },
      {
        phase: 'Phase 2 · Expansion Sahel',
        region: 'Sousse & Monastir',
        status: 'EXPANSION PLANIFIÉE',
        detail:
          'Déploiement du modèle auprès des pâtisseries, salles de sport et hôtels urbains du littoral Sahel.',
      },
      {
        phase: 'Phase 3 · Grand Tunis',
        region: 'Grand Tunis',
        status: 'HORIZON FUTUR',
        detail:
          'Passage à l’échelle multi-sites avec partenaires leasing structurés dans la région de la capitale.',
      },
    ],
    corridorsTitle: 'Axes Prioritaires Phase 1 à Sfax',
    prescriberNote:
      'Hypothèse de distribution : visites terrain B2B + vidéos démo bascule < 20 ms géociblées + prescripteurs locaux + sociétés de leasing potentielles (TLF, Attijari).',
  },
  sources: {
    eyebrow: '13 · Sources, Recherche & Transparence',
    headline: 'Chaque donnée externe est traçable.',
    subhead:
      'Publications institutionnelles tunisiennes et soumissions climatiques officielles appuyant le contexte national — sans citations inventées.',
    groups: [
      { topic: 'Transition Énergétique & Écologique', sourceIds: ['ndc3', 'snte'] },
      { topic: 'Électricité & Indicateur Carbone STEG', sourceIds: ['steg2024'] },
      { topic: 'Efficacité Énergétique dans le Bâtiment', sourceIds: ['anme'] },
      { topic: 'Responsabilité Déchets & Batteries', sourceIds: ['anged'] },
    ],
    openLink: 'Consulter la Source',
  },
  contact: {
    eyebrow: '14 · Passer à l’Action',
    headline: 'Gardez votre activité en marche. Rendez l’énergie plus intelligente.',
    subhead:
      'Découvrez comment DimaEnergy peut protéger vos équipements critiques et renforcer la résilience de votre infrastructure.',
    locationLabel: 'Ancrage Phase 1',
    locationValue: 'Sfax, Tunisie',
    emailLabel: 'Email de contact (fictif prototype)',
    emailValue: 'contact@dimaenergy.tn',
    whatsappLabel: 'Ligne WhatsApp Pilote (prototype)',
    whatsappValue: '+216 00 000 000',
    promoHighlightTitle: 'Offre Pilote Early-Adopter Sfax',
    promoHighlightBody:
      'Inscrivez-vous pour débloquer un pré-diagnostic gratuit de vos circuits vitaux à Sfax et réserver les tarifs équivalents annuels de lancement (offre prototype).',
    openPromoBtn: 'Voir le Pass Pilote',
    form: {
      name: 'Nom complet',
      namePlaceholder: 'ex. Karim Ben Salah…',
      businessName: 'Nom de l’établissement',
      businessPlaceholder: 'ex. Pâtisserie / Salle / Hôtel…',
      category: 'Secteur d’activité',
      corridor: 'Zone / Ville',
      email: 'Email professionnel',
      emailPlaceholder: 'vous@entreprise.tn…',
      phone: 'Téléphone / WhatsApp',
      phonePlaceholder: '+216 XX XXX XXX…',
      preferredPack: 'Configuration souhaitée',
      message: 'Équipements critiques à protéger',
      messagePlaceholder: 'ex. 2 chambres froides, 3 vitrines, caisses POS & routeur…',
      submitBtn: 'Demander une Démo & Débloquer l’Offre',
      submittingBtn: 'Préparation de la confirmation…',
      prototypeDisclaimer:
        'Note prototype : ce formulaire déclenche uniquement une confirmation simulée côté navigateur — aucun envoi serveur ni engagement contractuel réel.',
      successTitle: 'Demande de Démo Simulée Enregistrée',
      successBody:
        'Merci ! Dans le cadre d’un déploiement réel, Med Salim et Nour planifieraient votre audit circuits vitaux sur site à Sfax.',
      resetBtn: 'Envoyer une autre demande',
    },
  },
  promoModal: {
    badge: 'PHASE 1 SFAX · INCITATION PILOTE',
    title: 'Débloquez Votre Audit Énergétique Prioritaire à Sfax',
    subtitle:
      'Inscrivez-vous à une démonstration DimaEnergy pour bénéficier d’un diagnostic gratuit de vos circuits critiques et réserver le tarif annuel équivalent (prototype).',
    perks: [
      'Cartographie gratuite des circuits vitaux et risques surtensions à Sfax',
      'Simulation de blocage tarifaire annuel (à partir de 520 DT/mois éq. HT)',
      'Zéro achat matériel — pré-réservation créneau pilote Phase 1',
    ],
    disclaimer:
      'Offre promotionnelle de démonstration pour prototype entrepreneurial ; soumise à faisabilité technique sur site.',
    claimBtn: 'Profiter de l’Offre & Demander une Démo',
    whatsappBtn: 'Aller au Formulaire de Contact',
    dismissBtn: 'Continuer la visite',
    floatingTrigger: 'Offre Audit Pilote',
    submittedTitle: 'Pass Pilote Réservé (Prototype)',
    submittedPassCode: 'SFAX-PILOTE-2026',
  },
  chatbot: {
    launcherLabel: 'DimaBot · Questions & Avis',
    title: 'DimaBot · Conseiller Énergie',
    subtitle: 'Réponses + Enquête 60s',
    tabs: {
      chat: 'Guide & FAQ',
      survey: 'Enquête 60s',
      saved: 'Données',
    },
    welcomeMessage:
      'Bonjour ! Je suis DimaBot. Découvrez comment DimaEnergy protège chambres froides, caisses POS, cardio ou réception lors des coupures STEG — ou partagez 4 réponses rapides pour orienter notre lancement à Sfax.',
    welcomeFollowup: 'Choisissez une question fréquente ci-dessous ou lancez le diagnostic rapide :',
    startSurveyCta: 'Répondre à 4 Questions (Recommandation)',
    inputPlaceholder: 'Posez une question : prix, bascule <20 ms, diesel…',
    sendAria: 'Envoyer le message',
    faqChips: [
      {
        id: 'how',
        question: 'Comment fonctionne DimaEnergy lors d’une coupure STEG ?',
        answer:
          'Nous installons une armoire murale silencieuse (onduleur hybride + batterie LiFePO4) sur vos circuits vitaux. En cas de coupure ou pic STEG, la bascule se fait en <20 ms pour ~1,5–2h d’autonomie cible : caisses, Wi-Fi et froid continuent sans coupure.',
      },
      {
        id: 'cost',
        question: 'Combien coûte le service face au solaire ou au diesel ?',
        answer:
          'Zéro achat matériel de 15 000–35 000 DT ni groupe diesel bruyant : les offres proposées vont de 590 DT/mois (Essentiel 5 kW) à 950 DT/mois (Pro 8 kW) et 1 450 DT/mois (Intense 12 kW 3-ph) HT + frais d’installation uniques (1 200–2 200 DT).',
      },
      {
        id: 'sla',
        question: 'Qui gère la maintenance et le remplacement batterie ?',
        answer:
          'Maintenance préventive, supervision cellulaire 24/7, alertes WhatsApp (coupure, dérive froid, gaspillage nocturne) et remplacement batterie sont inclus avec un SLA cible <4h.',
      },
      {
        id: 'tenant',
        question: 'Je suis locataire sans accès toiture — est-ce compatible ?',
        answer:
          'Oui ! Sans panneaux solaires obligatoires sur le toit, l’armoire murale compacte se raccorde à votre tableau circuits vitaux et reste déplaçable si vous déménagez.',
      },
    ],
    survey: {
      intro:
        'Aidez Nour & Med Salim à perfectionner DimaEnergy ! Chaque réponse est enregistrée dans notre journal de validation terrain et génère votre recommandation.',
      stepLabels: ['1. Activité', '2. Problème & Alternative', '3. Budget (WTP)', '4. Validation'],
      qBusiness: 'Quel type d’établissement dirigez-vous (ou représentez-vous) ?',
      businessOptions: [
        'Pâtisserie / Restaurant',
        'Salle de Sport Privée',
        'Hôtel Urbain / Maison d’hôtes',
        'Clinique / Pharmacie / Bureau',
      ],
      qProblem: 'Quel problème électrique impacte le plus votre activité ?',
      problemOptions: [
        'Coupures STEG estivales (11h–18h) arrêtant les ventes',
        'Surtensions abîmant chambres froides / moteurs',
        'Coupures et surtensions menaçant stock / POS',
        'Bruit du diesel ou coût de 15k–35k DT du solaire',
      ],
      qAlternative: 'Comment gérez-vous les coupures aujourd’hui ?',
      alternativeOptions: [
        'Aucune solution — arrêt d’activité à chaque coupure',
        'Groupe diesel (bruit/carburant/délai 10–30 s)',
        'Petit onduleur UPS IT (5–15 min seulement)',
        'Solaire + batterie ou monitoring seul',
      ],
      qAlternativePain: 'Qu’est-ce qui vous frustre le plus dans cette solution (optionnel) ?',
      alternativePainPlaceholder: 'ex. Odeurs diesel, caisse qui redémarre, batterie HS après 1 an…',
      qBudget: 'Quel budget mensuel (DT HT) vous paraîtrait juste pour une continuité garantie ?',
      budgetOptions: [
        'Moins de 500 DT / mois',
        '500 – 800 DT / mois',
        '800 – 1 200 DT / mois',
        '1 200+ DT / mois (Triphasé / Forte charge)',
      ],
      qContact: 'Optionnel : Laissez vos coordonnées pour réserver un Audit Pilote Sfax',
      contactNamePlaceholder: 'Votre nom (optionnel)…',
      contactBusinessPlaceholder: 'Établissement & ville (ex. Sfax)…',
      contactInfoPlaceholder: 'Téléphone WhatsApp ou email (optionnel)…',
      submitBtn: 'Enregistrer & Voir ma Recommandation',
      submitting: 'Enregistrement en cours…',
      skipContactHint: 'Les réponses anonymes sont également enregistrées pour améliorer notre offre.',
      successTitle: 'Merci — Données Enregistrées !',
      successRecommendation: 'Configuration DimaEnergy recommandée :',
      successSavedNote:
        'Enregistré durablement dans le jeu de données local (E:\\Dima energy\\data\\discovery-responses.json).',
      restartSurvey: 'Soumettre un autre avis',
    },
    savedVault: {
      title: 'Journal des Réponses Clients Enregistrées',
      empty: 'Aucune réponse enregistrée pour l’instant. Complétez l’Enquête 60s ou le Formulaire pour collecter des données.',
      exportJson: 'Exporter JSON',
      exportCsv: 'Exporter CSV',
      totalPrefix: 'Total des retours enregistrés :',
      budgetLabel: 'Budget WTP',
      altLabel: 'Solution actuelle',
    },
  },
  footer: {
    tagline: 'Votre activité ne s’arrête jamais. Construisons un avenir énergétique plus intelligent.',
    academicNote:
      'Prototype Entrepreneurial DimaEnergy — Med Salim Gharsellaoui & Nour Abed (I3 Ingénierie des Données). Fondé sur le Lean Canvas et des sources institutionnelles traçables.',
    rights: '© 2026 Projet DimaEnergy · Sfax, Tunisie',
  },
};
