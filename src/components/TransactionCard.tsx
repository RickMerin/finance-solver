import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { formatCurrency } from '../utils/financeRules';
import type { Transaction } from '../types/transaction';

interface TransactionCardProps {
  transaction: Transaction;
  currency: string;
  onPress?: () => void;
  onDelete?: () => void;
}

export function TransactionCard({
  transaction,
  currency,
  onPress,
  onDelete,
}: TransactionCardProps) {
  const isExpense = transaction.type === 'expense';
  const amountColor = isExpense ? colors.expense : colors.income;
  const prefix = isExpense ? '-' : '+';

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.left}>
        <Text style={styles.category}>{transaction.category}</Text>
        {transaction.note ? (
          <Text style={styles.note} numberOfLines={1}>
            {transaction.note}
          </Text>
        ) : null}
        <Text style={styles.date}>
          {new Date(transaction.date).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {prefix}
          {formatCurrency(transaction.amount, currency)}
        </Text>
        {onDelete ? (
          <Pressable onPress={onDelete} hitSlop={8}>
            <Text style={styles.delete}>Delete</Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  left: {
    flex: 1,
    marginRight: spacing.md,
  },
  category: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  note: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  date: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  right: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  amount: {
    fontSize: 17,
    fontWeight: '700',
  },
  delete: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '600',
  },
});
