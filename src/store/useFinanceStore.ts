import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_CATEGORIES } from '../constants/categories';

interface FinanceSettings {
  currency: string;
  categories: string[];
  setCurrency: (currency: string) => void;
  setCategories: (categories: string[]) => void;
  addCategory: (category: string) => void;
  removeCategory: (category: string) => void;
}

export const useFinanceStore = create<FinanceSettings>()(
  persist(
    (set) => ({
      currency: 'USD',
      categories: [...DEFAULT_CATEGORIES],
      setCurrency: (currency) => set({ currency }),
      setCategories: (categories) => set({ categories }),
      addCategory: (category) =>
        set((state) => ({
          categories: state.categories.includes(category)
            ? state.categories
            : [...state.categories, category],
        })),
      removeCategory: (category) =>
        set((state) => ({
          categories: state.categories.filter((c) => c !== category),
        })),
    }),
    {
      name: 'finance-settings',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
