export interface PnLRecord {
  date: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingExpenses: number;
  ebitda: number;
  netIncome: number;
  category?: string;
  region?: string;
}

export interface PnLSummary {
  totalRevenue: number;
  totalCogs: number;
  grossProfitMargin: number;
  ebitdaMargin: number;
  netMargin: number;
  revenueGrowth: number;
}

export interface FilterState {
  dateFrom: string;
  dateTo: string;
  category: string;
  region: string;
  groupBy: string;
}