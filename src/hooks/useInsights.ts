import { useMemo } from 'react';
import { useTransactions } from './useTransactions';
import {
  computeMonthlySummary,
  filterTransactionsForMonth,
  generateInsights,
} from '../utils/financeRules';

export function useMonthlySummary() {
  const { data: transactions = [] } = useTransactions();

  return useMemo(() => {
    const monthTransactions = filterTransactionsForMonth(transactions);
    return computeMonthlySummary(monthTransactions);
  }, [transactions]);
}

export function useInsights() {
  const { data: transactions = [] } = useTransactions();

  return useMemo(() => {
    const monthTransactions = filterTransactionsForMonth(transactions);
    const summary = computeMonthlySummary(monthTransactions);
    return generateInsights(monthTransactions, summary);
  }, [transactions]);
}

export function useMonthTransactions() {
  const { data: transactions = [] } = useTransactions();
  return useMemo(
    () => filterTransactionsForMonth(transactions),
    [transactions],
  );
}
