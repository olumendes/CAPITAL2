import fallbackTransactionsData from '../pierre-transactions.json';

export const fallbackPierreTransactions = Array.isArray((fallbackTransactionsData as any)?.data)
  ? (fallbackTransactionsData as any).data
  : [];
