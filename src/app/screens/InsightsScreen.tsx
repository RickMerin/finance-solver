import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InsightCard } from '../../components/InsightCard';
import { SimpleBarChart } from '../../components/SimpleBarChart';
import { colors, radius, spacing } from '../../constants/theme';
import { useFinanceStore } from '../../store/useFinanceStore';
import { useTransactions } from '../../hooks/useTransactions';
import { useInsights, useMonthTransactions, useMonthlySummary } from '../../hooks/useInsights';
import {
  compareToPreviousMonth,
  computeCategoryBreakdown,
  computeHealthScore,
  formatCurrency,
} from '../../utils/financeRules';

export function InsightsScreen() {
  const currency = useFinanceStore((s) => s.currency);
  const { data: allTransactions = [] } = useTransactions();
  const monthTransactions = useMonthTransactions();
  const summary = useMonthlySummary();
  const insights = useInsights();

  const breakdown = computeCategoryBreakdown(monthTransactions);
  const topThree = breakdown.slice(0, 3);
  const healthScore = computeHealthScore(summary);
  const comparison = compareToPreviousMonth(monthTransactions, allTransactions);

  const comparisonText =
    comparison.direction === 'flat'
      ? 'Spending is similar to last month.'
      : comparison.direction === 'up'
        ? `Spending up ${comparison.changePercent}% vs last month.`
        : `Spending down ${Math.abs(comparison.changePercent)}% vs last month.`;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Insights</Text>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Financial health</Text>
          <Text style={styles.scoreValue}>{healthScore}/100</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending breakdown</Text>
          {breakdown.length > 0 ? (
            <>
              <SimpleBarChart data={breakdown} />
              {breakdown.map((item) => (
                <View key={item.category} style={styles.breakdownRow}>
                  <Text style={styles.breakdownCategory}>{item.category}</Text>
                  <Text style={styles.breakdownAmount}>
                    {formatCurrency(item.amount, currency)} · {item.percentage}%
                  </Text>
                </View>
              ))}
            </>
          ) : (
            <Text style={styles.muted}>No expenses yet this month.</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top 3 categories</Text>
          {topThree.length > 0 ? (
            topThree.map((item, index) => (
              <Text key={item.category} style={styles.topItem}>
                {index + 1}. {item.category} — {formatCurrency(item.amount, currency)}
              </Text>
            ))
          ) : (
            <Text style={styles.muted}>Add expenses to see top categories.</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monthly comparison</Text>
          <Text style={styles.comparison}>{comparisonText}</Text>
        </View>

        {insights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  scoreCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  scoreLabel: {
    color: colors.textMuted,
    fontSize: 14,
  },
  scoreValue: {
    color: colors.primary,
    fontSize: 36,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  breakdownCategory: {
    color: colors.text,
    fontSize: 14,
  },
  breakdownAmount: {
    color: colors.textMuted,
    fontSize: 14,
  },
  topItem: {
    color: colors.text,
    fontSize: 15,
  },
  comparison: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  muted: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
