export const kpis = {
  netYieldFullyLoaded: -1.19,
  netYieldPreLeverage: 5.74,
  roe: -1.31,
  debtEquity: 1.19,
  interestCoverage: 1.56,
  assetCoverage: 1.67,
  recognitionTimingRisk: 51.2,
  totalRevenue: 32.5,
  netIncome: -5.0,
  gbpHedgeEffectiveness: 14.9,
  orionExposurePar: 54.75,
  orionExposureRecovery: 44.31
};

export const loans = [
  { id: 'WTM-L-0001', obligor: 'Orion Studios', industry: 'Film Production', balance: 45000000, interest: 6.5, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0002', obligor: 'Orion Studios', industry: 'Film Production', balance: 25000000, interest: 10.25, pik: 'NO', risk: 'HIGH', delinq: 92 },
  { id: 'WTM-L-0003', obligor: 'Emberlight Records', industry: 'Music Publishing', balance: 58500000, interest: 5.25, pik: 'YES', risk: 'MEDIUM', delinq: 0 },
  { id: 'WTM-L-0004', obligor: 'Prismrock Live', industry: 'Live Entertainment', balance: 20000000, interest: 9.5, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0005', obligor: 'Lumivue Streaming', industry: 'Streaming', balance: 80000000, interest: 7.0, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0006', obligor: 'Solara Content', industry: 'Content Rights', balance: 32000000, interest: 4.75, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0007', obligor: 'Ridgeline Post', industry: 'Post Production', balance: 15000000, interest: 11.0, pik: 'NO', risk: 'MEDIUM', delinq: 0 },
  { id: 'WTM-L-0008', obligor: 'Frostgate Films', industry: 'Film Production', balance: 22000000, interest: 6.0, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0009', obligor: 'Haruki Anime', industry: 'Film Production', balance: 18000000, interest: 8.75, pik: 'NO', risk: 'MEDIUM', delinq: 0 },
  { id: 'WTM-L-0011', obligor: 'Timberline Music', industry: 'Music Publishing', balance: 30500000, interest: 9.0, pik: 'NO', risk: 'LOW', delinq: 0 },
  { id: 'WTM-L-0012', obligor: 'Greystone Bridge', industry: 'Bridge', balance: 12000000, interest: 8.0, pik: 'NO', risk: 'LOW', delinq: 0 },
];

export const alerts = [
  { level: 'critical', text: 'GBP FX Hedge Ineffective – Direction Wrong (14.9% effectiveness)' },
  { level: 'high', text: 'Orion Concentration Under Review – 30‑Day Standstill with Agent' },
  { level: 'medium', text: 'Recognition‑Timing Risk Elevated (51.2%) – $14.4M CDS Settlement Lag' },
  { level: 'medium', text: 'Emberlight PIK – 2nd Consecutive Election; 3rd Triggers Step‑Up' }
];

export const waterfallData = [
  { name: 'Total Revenue', value: 32.5 },
  { name: 'Interest Expense', value: -29.3 },
  { name: 'Management Fee', value: -3.8 },
  { name: 'Lease Costs', value: -1.4 },
  { name: 'Other Costs', value: -3.0 },
  { name: 'Net Income', value: -5.0 }
];

export const hedgeEffectivenessData = [
  { type: 'Interest Rate Swap', notional: 250000000, pnl: -3842000, exposureMvmt: 3550000, ratio: 0.92, status: 'PARTIALLY EFFECTIVE' },
  { type: 'Orion CDS', notional: 25000000, pnl: 14437500, exposureMvmt: -14437500, ratio: 1.0, status: 'EFFECTIVE' },
  { type: 'GBP FX Forward', notional: 30464000, pnl: -2273600, exposureMvmt: -2273600, ratio: -1.0, status: 'INEFFECTIVE' },
  { type: 'JPY FX Forward', notional: 15789474, pnl: -493860, exposureMvmt: 650000, ratio: 0.76, status: 'PARTIALLY EFFECTIVE' },
];

export const revolverData = [
  { facility: 'WTM-L-0006', obligor: 'Solara Content Partners', commitment: 50000000, drawn: 32000000, undrawn: 18000000, utilPct: 64, unusedFee: 50, utilFee: 25 },
  { facility: 'BLA-0128', obligor: 'Orion Studios', commitment: 15000000, drawn: 9750000, undrawn: 5250000, utilPct: 65, unusedFee: 50, utilFee: 0 },
];

export const leaseData = [
  { id: 'LEASE-NYC-M', category: 'Real Estate - Office', cost: 1704000, classification: 'Operating', disputed: 'NO' },
  { id: 'LEASE-LA-M', category: 'Real Estate - Office', cost: 1056000, classification: 'Operating', disputed: 'NO' },
  { id: 'LEASE-CMP-M', category: 'IT Infrastructure', cost: 2580000, classification: 'Operating', disputed: 'NO' },
  { id: 'LEASE-CML-Q', category: 'Content Library', cost: 1800000, classification: 'Operating / Investment', disputed: 'YES' },
  { id: 'LEASE-CML-Q2', category: 'Content Library', cost: 340000, classification: 'Operating', disputed: 'NO' },
  { id: 'LEASE-JPY-Q', category: 'Content Library (JPY)', cost: 868000, classification: 'Operating', disputed: 'NO' },
];
