import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import type { Insight } from '../types/insight';

const severityColors = {
  info: colors.primary,
  warning: colors.warning,
  success: colors.success,
} as const;

interface InsightCardProps {
  insight: Insight;
}

export function InsightCard({ insight }: InsightCardProps) {
  const color = severityColors[insight.severity];

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <Text style={styles.message}>{insight.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  message: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
});
