import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { formatCurrency } from '../utils/financeRules';
import type { MonthlySummary } from '../types/transaction';

interface SummaryCardProps {
  summary: MonthlySummary;
  currency: string;
  statusLabel: string;
  statusColor: string;
}

export function SummaryCard({
  summary,
  currency,
  statusLabel,
  statusColor,
}: SummaryCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>This month</Text>
      <View style={styles.row}>
        <Stat label="Income" value={formatCurrency(summary.income, currency)} color={colors.income} />
        <Stat label="Expenses" value={formatCurrency(summary.expenses, currency)} color={colors.expense} />
      </View>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={[styles.balanceValue, { color: summary.balance >= 0 ? colors.success : colors.danger }]}>
          {formatCurrency(summary.balance, currency)}
        </Text>
      </View>
      <View style={[styles.statusPill, { backgroundColor: `${statusColor}22` }]}>
        <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
      </View>
    </View>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    color: colors.textMuted,
    fontSize: 14,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stat: {
    flex: 1,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  balanceRow: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statusPill: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
