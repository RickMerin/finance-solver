import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = 'finance-transactions-cache';

export async function getCachedTransactions<T>(): Promise<T[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T[];
  } catch {
    return null;
  }
}

export async function setCachedTransactions<T>(transactions: T[]): Promise<void> {
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(transactions));
}

export async function clearCachedTransactions(): Promise<void> {
  await AsyncStorage.removeItem(CACHE_KEY);
}
