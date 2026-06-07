import { useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../../constants/theme';
import { useFinanceStore } from '../../store/useFinanceStore';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'BRL', 'JPY'];

export function SettingsScreen() {
  const currency = useFinanceStore((s) => s.currency);
  const categories = useFinanceStore((s) => s.categories);
  const setCurrency = useFinanceStore((s) => s.setCurrency);
  const addCategory = useFinanceStore((s) => s.addCategory);
  const removeCategory = useFinanceStore((s) => s.removeCategory);

  const [newCategory, setNewCategory] = useState('');

  function handleAddCategory() {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    addCategory(trimmed);
    setNewCategory('');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Settings</Text>

        <Section title="Currency">
          <View style={styles.row}>
            {CURRENCIES.map((code) => (
              <Pressable
                key={code}
                style={[styles.chip, currency === code && styles.chipActive]}
                onPress={() => setCurrency(code)}
              >
                <Text style={[styles.chipText, currency === code && styles.chipTextActive]}>
                  {code}
                </Text>
              </Pressable>
            ))}
          </View>
        </Section>

        <Section title="Categories">
          <View style={styles.row}>
            {categories.map((category) => (
              <Pressable
                key={category}
                style={styles.categoryChip}
                onLongPress={() => removeCategory(category)}
              >
                <Text style={styles.categoryText}>{category}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.hint}>Long-press a category to remove it.</Text>
          <View style={styles.addRow}>
            <TextInput
              style={styles.input}
              value={newCategory}
              onChangeText={setNewCategory}
              placeholder="New category"
              placeholderTextColor={colors.textMuted}
            />
            <Pressable style={styles.addButton} onPress={handleAddCategory}>
              <Text style={styles.addButtonText}>Add</Text>
            </Pressable>
          </View>
        </Section>

        <Section title="Backup / export">
          <Text style={styles.muted}>
            Export to CSV coming in a future update. Data is stored locally on this device.
          </Text>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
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
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.textMuted,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.text,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
  },
  categoryText: {
    color: colors.text,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 12,
  },
  addRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    padding: spacing.md,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  addButtonText: {
    color: colors.text,
    fontWeight: '700',
  },
  muted: {
    color: colors.textMuted,
    lineHeight: 22,
  },
});
