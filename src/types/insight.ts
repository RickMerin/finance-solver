export type InsightSeverity = 'info' | 'warning' | 'success';

export interface Insight {
  id: string;
  message: string;
  severity: InsightSeverity;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
}
