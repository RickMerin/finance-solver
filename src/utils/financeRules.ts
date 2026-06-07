import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Transaction, MonthlySummary } from '../types/transaction';
import type { CategoryBreakdown, Insight } from '../types/insight';

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getMonthRange(reference = new Date()) {
  const start = new Date(reference.getFullYear(), reference.getMonth(), 1);
  const end = new Date(reference.getFullYear(), reference.getMonth() + 1, 0, 23, 59, 59);
  return { start, end };
}

export function filterTransactionsForMonth(
  transactions: Transaction[],
  reference = new Date(),
): Transaction[] {
  const { start, end } = getMonthRange(reference);
  return transactions.filter((t) => {
    const date = new Date(t.date);
    return date >= start && date <= end;
  });
}

export function computeMonthlySummary(transactions: Transaction[]): MonthlySummary {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}

export function computeCategoryBreakdown(
  transactions: Transaction[],
): CategoryBreakdown[] {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);
  if (total === 0) return [];

  const byCategory = new Map<string, number>();
  for (const t of expenses) {
    byCategory.set(t.category, (byCategory.get(t.category) ?? 0) + t.amount);
  }

  return [...byCategory.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: Math.round((amount / total) * 100),
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function computeHealthScore(summary: MonthlySummary): number {
  if (summary.income === 0 && summary.expenses === 0) return 50;
  if (summary.income === 0) return 20;

  const savingsRate = summary.balance / summary.income;
  if (savingsRate >= 0.2) return 90;
  if (savingsRate >= 0.1) return 75;
  if (savingsRate >= 0) return 60;
  if (savingsRate >= -0.1) return 40;
  return 20;
}

export function generateInsights(
  transactions: Transaction[],
  summary: MonthlySummary,
): Insight[] {
  const insights: Insight[] = [];
  const breakdown = computeCategoryBreakdown(transactions);

  if (summary.expenses > summary.income && summary.income > 0) {
    insights.push({
      id: 'overspending',
      message: 'You are overspending this month.',
      severity: 'warning',
    });
  } else if (summary.balance >= 0 && summary.income > 0) {
    insights.push({
      id: 'on-track',
      message: 'You are on track this month.',
      severity: 'success',
    });
  }

  const food = breakdown.find((b) => b.category.toLowerCase() === 'food');
  if (food && food.percentage > 40) {
    insights.push({
      id: 'food-high',
      message: `Food spending is high at ${food.percentage}% of expenses.`,
      severity: 'warning',
    });
  }

  if (summary.income > 0 && summary.balance <= 0) {
    insights.push({
      id: 'no-savings',
      message: 'No savings this month.',
      severity: 'warning',
    });
  }

  if (breakdown.length >= 2) {
    const top = breakdown[0];
    const prevMonthTop = top.category;
    insights.push({
      id: 'top-category',
      message: `${prevMonthTop} is your top spending category.`,
      severity: 'info',
    });
  }

  return insights.slice(0, 3);
}

export function compareToPreviousMonth(
  current: Transaction[],
  allTransactions: Transaction[],
): { changePercent: number; direction: 'up' | 'down' | 'flat' } {
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevTransactions = filterTransactionsForMonth(allTransactions, prev);
  const currentExpenses = current
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
  const prevExpenses = prevTransactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  if (prevExpenses === 0) {
    return { changePercent: 0, direction: 'flat' };
  }

  const changePercent = Math.round(
    ((currentExpenses - prevExpenses) / prevExpenses) * 100,
  );

  if (changePercent > 5) return { changePercent, direction: 'up' };
  if (changePercent < -5) return { changePercent, direction: 'down' };
  return { changePercent, direction: 'flat' };
}
