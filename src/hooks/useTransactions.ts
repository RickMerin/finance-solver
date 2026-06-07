import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateTransactionInput, Transaction } from '../types/transaction';
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from '../services/transactionService';
import { getCachedTransactions, setCachedTransactions } from '../utils/cache';

export const TRANSACTIONS_KEY = ['transactions'] as const;

export function useTransactions() {
  return useQuery({
    queryKey: TRANSACTIONS_KEY,
    queryFn: async () => {
      const cached = await getCachedTransactions<Transaction>();
      try {
        const fresh = await fetchTransactions(30);
        await setCachedTransactions(fresh);
        return fresh;
      } catch {
        if (cached) return cached;
        throw new Error('Unable to load transactions');
      }
    },
    staleTime: 1000 * 60,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTransaction,
    onMutate: async (input: CreateTransactionInput) => {
      await queryClient.cancelQueries({ queryKey: TRANSACTIONS_KEY });
      const previous = queryClient.getQueryData<Transaction[]>(TRANSACTIONS_KEY);

      const optimistic: Transaction = {
        id: `temp-${Date.now()}`,
        user_id: 'local',
        type: input.type,
        amount: input.amount,
        category: input.category,
        note: input.note ?? null,
        date: input.date ?? new Date().toISOString(),
        created_at: new Date().toISOString(),
      };

      queryClient.setQueryData<Transaction[]>(TRANSACTIONS_KEY, (old = []) => [
        optimistic,
        ...old,
      ]);

      return { previous };
    },
    onError: (_err, _input, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TRANSACTIONS_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TRANSACTIONS_KEY });
    },
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CreateTransactionInput> }) =>
      updateTransaction(id, input),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TRANSACTIONS_KEY });
    },
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTransaction,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: TRANSACTIONS_KEY });
      const previous = queryClient.getQueryData<Transaction[]>(TRANSACTIONS_KEY);

      queryClient.setQueryData<Transaction[]>(TRANSACTIONS_KEY, (old = []) =>
        old.filter((t) => t.id !== id),
      );

      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TRANSACTIONS_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TRANSACTIONS_KEY });
    },
  });
}
