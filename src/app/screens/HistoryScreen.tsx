import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TransactionCard } from '../../components/TransactionCard';
import { colors, radius, spacing } from '../../constants/theme';
import { useFinanceStore } from '../../store/useFinanceStore';
import { useDeleteTransaction, useTransactions } from '../../hooks/useTransactions';
import type { TransactionType } from '../../types/transaction';

type FilterType = 'all' | TransactionType;

export function HistoryScreen() {
  const currency = useFinanceStore((s) => s.currency);
  const categories = useFinanceStore((s) => s.categories);
  const { data: transactions = [], isLoading, refetch, isRefetching } = useTransactions();
  const deleteMutation = useDeleteTransaction();

  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false;
      if (categoryFilter && t.category !== categoryFilter) return false;
      return true;
    });
  }, [transactions, typeFilter, categoryFilter]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.heading}>History</Text>
        <View style={styles.filters}>
          {(['all', 'expense', 'income'] as const).map((value) => (
            <FilterChip
              key={value}
              label={value === 'all' ? 'All' : value}
              active={typeFilter === value}
              onPress={() => setTypeFilter(value)}
            />
          ))}
        </View>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryFilters}
          renderItem={({ item }) => (
            <FilterChip
              label={item}
              active={categoryFilter === item}
              onPress={() =>
                setCategoryFilter((current) => (current === item ? null : item))
              }
            />
          )}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshing={isRefetching}
          onRefresh={refetch}
          ListEmptyComponent={
            <Text style={styles.empty}>No transactions yet.</Text>
          }
          renderItem={({ item }) => (
            <TransactionCard
              transaction={item}
              currency={currency}
              onDelete={() => deleteMutation.mutate(item.id)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  filters: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  categoryFilters: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.text,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  loader: {
    marginTop: spacing.xl,
  },
  empty: {
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
