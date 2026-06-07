import type { CreateTransactionInput, Transaction } from '../types/transaction';
import { getCachedTransactions, setCachedTransactions } from '../utils/cache';

const LOCAL_USER_ID = 'local';

function createId(): string {
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

async function getLocalTransactions(): Promise<Transaction[]> {
  return (await getCachedTransactions<Transaction>()) ?? [];
}

async function saveLocalTransactions(transactions: Transaction[]): Promise<void> {
  await setCachedTransactions(transactions);
}

export async function fetchTransactions(limitDays = 30): Promise<Transaction[]> {
  const since = new Date();
  since.setDate(since.getDate() - limitDays);

  const all = await getLocalTransactions();
  return all
    .filter((transaction) => new Date(transaction.date) >= since)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function createTransaction(
  input: CreateTransactionInput,
): Promise<Transaction> {
  const now = new Date().toISOString();
  const transaction: Transaction = {
    id: createId(),
    user_id: LOCAL_USER_ID,
    type: input.type,
    amount: input.amount,
    category: input.category,
    note: input.note ?? null,
    date: input.date ?? now,
    created_at: now,
  };

  const all = await getLocalTransactions();
  await saveLocalTransactions([transaction, ...all]);
  return transaction;
}

export async function updateTransaction(
  id: string,
  input: Partial<CreateTransactionInput>,
): Promise<Transaction> {
  const all = await getLocalTransactions();
  const index = all.findIndex((transaction) => transaction.id === id);
  if (index === -1) throw new Error('Transaction not found');

  const updated: Transaction = {
    ...all[index],
    ...input,
    note: input.note !== undefined ? (input.note ?? null) : all[index].note,
  };

  const next = [...all];
  next[index] = updated;
  await saveLocalTransactions(next);
  return updated;
}

export async function deleteTransaction(id: string): Promise<void> {
  const all = await getLocalTransactions();
  await saveLocalTransactions(all.filter((transaction) => transaction.id !== id));
}
