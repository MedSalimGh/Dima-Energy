export type Locale = 'en' | 'fr';

export type PackageId = 'essentiel' | 'pro' | 'intense' | 'dimacare';
export type IndustryId = 'pastry' | 'gym' | 'hotel';
export type OperatingModeId = 'normal' | 'outage' | 'backup' | 'restoration';
export type CompetitorId = 'monitoring' | 'ups' | 'diesel' | 'solar' | 'dimaenergy';

export interface PackageSpec {
  id: PackageId;
  powerKw: number | null;
  storageKwh: number | null;
  threePhase?: boolean;
  installFeeDt: number;
  monthlyDt: number;
  annualMonthlyEqDt: number | null;
  variableCostDt: number;
  isRecommended?: boolean;
  isAddon?: boolean;
}

export const PACKAGES: PackageSpec[] = [
  {
    id: 'essentiel',
    powerKw: 5,
    storageKwh: 5,
    installFeeDt: 1200,
    monthlyDt: 590,
    annualMonthlyEqDt: 520,
    variableCostDt: 350,
  },
  {
    id: 'pro',
    powerKw: 8,
    storageKwh: 10,
    installFeeDt: 1600,
    monthlyDt: 950,
    annualMonthlyEqDt: 850,
    variableCostDt: 490,
    isRecommended: true,
  },
  {
    id: 'intense',
    powerKw: 12,
    storageKwh: 15,
    threePhase: true,
    installFeeDt: 2200,
    monthlyDt: 1450,
    annualMonthlyEqDt: 1280,
    variableCostDt: 720,
  },
  {
    id: 'dimacare',
    powerKw: null,
    storageKwh: null,
    installFeeDt: 600,
    monthlyDt: 190,
    annualMonthlyEqDt: null,
    variableCostDt: 45,
    isAddon: true,
  },
];

export const FINANCIAL_ASSUMPTIONS = {
  fixedMonthlyDt: 8000,
  fixedBreakdown: [
    { key: 'founders', amountDt: 3000 },
    { key: 'technician', amountDt: 1800 },
    { key: 'workshop', amountDt: 1000 },
    { key: 'commercial', amountDt: 800 },
    { key: 'cloud', amountDt: 700 },
    { key: 'transport', amountDt: 700 },
  ],
  variableCostMinDt: 350,
  variableCostMaxDt: 490,
  estimatedCacDt: 600,
  targetBreakevenClients: 27,
  targetBreakevenMix: { essentiel: 14, pro: 13 },
  targetBreakevenMrrDt: 19270,
  targetAvgUnitMarginDt: 300,
  breakevenWithDimaCare: { baasClients: 20, dimacareClients: 15 },
  targetRetention12mPct: 85,
  targetMaxMonthlyChurnPct: 1.5,
  targetContinuityPct: 99.5,
  targetSlaHours: 4,
  switchoverMs: 20,
} as const;

export interface CompetitorPoint {
  id: CompetitorId;
  xInvestment: number;
  yContinuity: number;
  isDima?: boolean;
}

export const COMPETITORS: CompetitorPoint[] = [
  { id: 'monitoring', xInvestment: 18, yContinuity: 18 },
  { id: 'ups', xInvestment: 34, yContinuity: 35 },
  { id: 'diesel', xInvestment: 68, yContinuity: 54 },
  { id: 'solar', xInvestment: 86, yContinuity: 78 },
  { id: 'dimaenergy', xInvestment: 22, yContinuity: 88, isDima: true },
];

export interface InstitutionalSource {
  id: string;
  topic: 'transition' | 'electricity' | 'efficiency' | 'waste';
  organization: string;
  dateLabel: string;
  url: string;
  metricValue?: string;
}

export const INSTITUTIONAL_SOURCES: InstitutionalSource[] = [
  {
    id: 'ndc3',
    topic: 'transition',
    organization: 'Republic of Tunisia / UNFCCC — NDC 3.0',
    dateLabel: 'April 2026',
    url: 'https://unfccc.int/sites/default/files/2026-04/Document%20CDN3.0%20-version%20Finale.pdf',
    metricValue: '-62% (2035) / -46.4% (2030)',
  },
  {
    id: 'steg2024',
    topic: 'electricity',
    organization: 'STEG — Annual Report 2024',
    dateLabel: '2024',
    url: 'https://www.steg.com.tn/system/files/pdf/DG_RA_2024_Fr_0.pdf',
    metricValue: '418.9 gCO2eq/kWh',
  },
  {
    id: 'anme',
    topic: 'efficiency',
    organization: 'ANME — Energy Efficiency in Buildings',
    dateLabel: 'Official Portal',
    url: 'https://anme.tn/en/content/construction',
    metricValue: '~27%',
  },
  {
    id: 'snte',
    topic: 'transition',
    organization: 'Ministry of Environment — SNTE',
    dateLabel: '2035 / 2050 Strategy',
    url: 'https://www.environnement.gov.tn/la-strategie-nationale-de-transition-ecologique/la-strategie-nationale-de-transition-ecologique',
  },
  {
    id: 'anged',
    topic: 'waste',
    organization: 'ANGED — National Waste Management Agency',
    dateLabel: 'Law 96-41 / Decree 2005-3395',
    url: 'https://www.anged.nat.tn/',
  },
];

export interface HardwareHotspot {
  id: string;
  position: [number, number, number];
  accent: 'energy' | 'mint';
}

export const HARDWARE_HOTSPOTS: HardwareHotspot[] = [
  { id: 'inverter', position: [0, 0.72, 0.36], accent: 'energy' },
  { id: 'lifepo4', position: [0, -0.45, 0.36], accent: 'mint' },
  { id: 'switchover', position: [-0.52, 0.35, 0.32], accent: 'energy' },
  { id: 'subpanel', position: [-0.5, -0.88, 0.3], accent: 'mint' },
  { id: 'telemetry', position: [0.5, 0.96, 0.34], accent: 'mint' },
];

export const TELEMETRY_MODES: Record<
  OperatingModeId,
  {
    gridKw: number;
    batteryKw: number;
    loadKw: number;
    voltageV: number;
    socPct: number;
    backupMinutes: number;
    switchoverMs: number;
    series: number[];
  }
> = {
  normal: {
    gridKw: 5.1,
    batteryKw: 0.3,
    loadKw: 4.8,
    voltageV: 230,
    socPct: 96,
    backupMinutes: 118,
    switchoverMs: 0,
    series: [4.2, 4.4, 4.7, 4.6, 4.9, 5.0, 4.8, 4.7, 4.9, 4.8, 4.8, 4.8],
  },
  outage: {
    gridKw: 0.0,
    batteryKw: 4.9,
    loadKw: 4.9,
    voltageV: 0,
    socPct: 95,
    backupMinutes: 114,
    switchoverMs: 14,
    series: [4.7, 4.8, 4.9, 4.9, 4.8, 4.9, 5.0, 4.9, 4.9, 4.9, 4.9, 4.9],
  },
  backup: {
    gridKw: 0.0,
    batteryKw: 4.6,
    loadKw: 4.6,
    voltageV: 0,
    socPct: 68,
    backupMinutes: 82,
    switchoverMs: 14,
    series: [4.9, 4.8, 4.7, 4.6, 4.6, 4.5, 4.6, 4.7, 4.6, 4.6, 4.5, 4.6],
  },
  restoration: {
    gridKw: 6.4,
    batteryKw: -1.8,
    loadKw: 4.6,
    voltageV: 231,
    socPct: 72,
    backupMinutes: 88,
    switchoverMs: 12,
    series: [4.6, 4.6, 4.5, 4.6, 4.7, 4.6, 4.6, 4.5, 4.6, 4.7, 4.6, 4.6],
  },
};

export const SFAX_CORRIDORS = [
  'Centre-Ville',
  'Route de Tunis',
  'Route Lafrane',
  'Route El Ain',
  'Route de Soukra',
] as const;

export const INDUSTRY_IMAGES: Record<IndustryId, string> = {
  pastry: '/images/industry-pastry.png',
  gym: '/images/industry-gym.png',
  hotel: '/images/industry-hotel.png',
};

export const CARBON_DEFAULTS = {
  dieselLitersPerKwh: 0.4,
  dieselKgCo2PerLiter: 2.68,
  stegPlantFactorGPerKwh: 418.9,
  gridConsumptionSensitivityGPerKwh: 558,
} as const;
