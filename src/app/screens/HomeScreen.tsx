import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SummaryCard } from '../../components/SummaryCard';
import { InsightCard } from '../../components/InsightCard';
import { APP_NAME } from '../../constants/app';
import { colors, spacing } from '../../constants/theme';
import { useFinanceStore } from '../../store/useFinanceStore';
import { useInsights, useMonthlySummary } from '../../hooks/useInsights';

export function HomeScreen() {
  const currency = useFinanceStore((s) => s.currency);
  const summary = useMonthlySummary();
  const insights = useInsights();

  const isOnTrack = summary.balance >= 0 || summary.income === 0;
  const statusLabel = isOnTrack ? 'You are on track' : 'Overspending';
  const statusColor = isOnTrack ? colors.success : colors.warning;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.appName}>{APP_NAME}</Text>
        <Text style={styles.heading}>How am I doing?</Text>
        <SummaryCard
          summary={summary}
          currency={currency}
          statusLabel={statusLabel}
          statusColor={statusColor}
        />
        {insights.length > 0 ? (
          <View style={styles.insights}>
            <Text style={styles.sectionTitle}>Insights</Text>
            {insights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Add a transaction to see your monthly insights.
            </Text>
          </View>
        )}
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
  appName: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: 14,
    marginBottom: spacing.sm,
  },
  insights: {
    gap: spacing.sm,
  },
  empty: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
