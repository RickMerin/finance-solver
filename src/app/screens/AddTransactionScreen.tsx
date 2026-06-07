import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../../components/CategoryChip';
import { colors, radius, spacing } from '../../constants/theme';
import { useFinanceStore } from '../../store/useFinanceStore';
import { useCreateTransaction } from '../../hooks/useTransactions';
import type { TransactionType } from '../../types/transaction';

export function AddTransactionScreen() {
  const categories = useFinanceStore((s) => s.categories);
  const createMutation = useCreateTransaction();

  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState(categories[0] ?? 'Other');
  const [note, setNote] = useState('');

  const filteredCategories =
    type === 'income'
      ? categories.filter((c) => ['Salary', 'Other'].includes(c))
      : categories.filter((c) => c !== 'Salary');

  const parsedAmount = parseFloat(amount.replace(',', '.'));
  const canSave = !Number.isNaN(parsedAmount) && parsedAmount > 0 && category.length > 0;

  async function handleSave() {
    if (!canSave) return;

    try {
      await createMutation.mutateAsync({
        type,
        amount: parsedAmount,
        category,
        note: note.trim() || undefined,
      });
      setAmount('');
      setNote('');
      Alert.alert('Saved', 'Transaction added.');
    } catch (error) {
      Alert.alert(
        'Could not save',
        error instanceof Error ? error.message : 'Try again.',
      );
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.heading}>Add transaction</Text>

          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
            keyboardType="decimal-pad"
            autoFocus
          />

          <View style={styles.toggleRow}>
            <ToggleButton
              label="Expense"
              active={type === 'expense'}
              onPress={() => {
                setType('expense');
                if (category === 'Salary') setCategory('Food');
              }}
              activeColor={colors.expense}
            />
            <ToggleButton
              label="Income"
              active={type === 'income'}
              onPress={() => {
                setType('income');
                setCategory('Salary');
              }}
              activeColor={colors.income}
            />
          </View>

          <Text style={styles.label}>Category</Text>
          <View style={styles.chips}>
            {filteredCategories.map((item) => (
              <CategoryChip
                key={item}
                label={item}
                selected={category === item}
                onPress={() => setCategory(item)}
              />
            ))}
          </View>

          <Text style={styles.label}>Note (optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="Coffee, rent, etc."
            placeholderTextColor={colors.textMuted}
          />

          <Pressable
            style={[styles.saveButton, !canSave && styles.saveDisabled]}
            onPress={handleSave}
            disabled={!canSave || createMutation.isPending}
          >
            <Text style={styles.saveText}>
              {createMutation.isPending ? 'Saving…' : 'Save'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ToggleButton({
  label,
  active,
  onPress,
  activeColor,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  activeColor: string;
}) {
  return (
    <Pressable
      style={[
        styles.toggle,
        active && { backgroundColor: `${activeColor}33`, borderColor: activeColor },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.toggleText, active && { color: activeColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  amountInput: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  toggle: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  toggleText: {
    color: colors.textMuted,
    fontWeight: '700',
    fontSize: 15,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  noteInput: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    padding: spacing.md,
    minHeight: 48,
  },
  saveButton: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveDisabled: {
    opacity: 0.4,
  },
  saveText: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
});
