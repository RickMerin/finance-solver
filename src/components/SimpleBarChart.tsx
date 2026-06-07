import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../constants/theme';
import type { CategoryBreakdown } from '../types/insight';

interface SimpleBarChartProps {
  data: CategoryBreakdown[];
  maxItems?: number;
}

export function SimpleBarChart({ data, maxItems = 5 }: SimpleBarChartProps) {
  const items = data.slice(0, maxItems);
  const maxAmount = items[0]?.amount ?? 1;

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <View key={item.category} style={styles.row}>
          <View
            style={[
              styles.bar,
              { width: `${Math.max(8, (item.amount / maxAmount) * 100)}%` },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    height: 10,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },
});
