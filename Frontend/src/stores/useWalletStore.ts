import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WalletLedgerEntry } from '@/schemas';

interface DepositPayload {
  amountSAR: number;
  methodName: string;
  txnId: string;
  duplicateKey?: string;
  orderNum: string;
  localAmount: string;
  date: string;
}

interface DeductPayload {
  amountSAR: number;
  methodLabel: string;
  details: string;
  target: string;
  localAmount: string;
  orderNum: string;
  date: string;
}

interface WalletState {
  balance: number;
  ledger: WalletLedgerEntry[];
  usedTxnIds: string[];
  deposit: (payload: DepositPayload) => void;
  deduct: (payload: DeductPayload) => void;
  markTxnUsed: (duplicateKey?: string) => void;
  removeUsedTxn: (txnKey: string) => void;
  clearUsedTxns: () => void;
  adjustBalance: (deltaSAR: number) => void;
  isBalanceSufficient: (sarAmount: number) => boolean;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      balance: 100.0,
      ledger: [],
      usedTxnIds: [],

      /**
       * Credit wallet after verified deposit.
       */
      deposit: ({ amountSAR, methodName, txnId, duplicateKey, orderNum, localAmount, date }) =>
        set((state) => {
          const nextBalance = Number((state.balance + amountSAR).toFixed(2));
          const usedTxnIds =
            duplicateKey && !state.usedTxnIds.includes(duplicateKey)
              ? [...state.usedTxnIds, duplicateKey]
              : state.usedTxnIds;

          const entry: WalletLedgerEntry = {
            type: 'in',
            orderNum,
            method: methodName,
            details: `شحن محفظة — ${methodName}`,
            target: txnId,
            localAmount,
            sarAmount: amountSAR,
            balanceAfter: nextBalance,
            date,
          };

          return {
            balance: nextBalance,
            usedTxnIds,
            ledger: [entry, ...state.ledger],
          };
        }),

      /**
       * Deduct from wallet for an order or merchant batch.
       */
      deduct: ({ amountSAR, methodLabel, details, target, localAmount, orderNum, date }) =>
        set((state) => {
          const nextBalance = Number(Math.max(0, state.balance - amountSAR).toFixed(2));
          const entry: WalletLedgerEntry = {
            type: 'out',
            orderNum,
            method: methodLabel,
            details,
            target,
            localAmount,
            sarAmount: amountSAR,
            balanceAfter: nextBalance,
            date,
          };
          return {
            balance: nextBalance,
            ledger: [entry, ...state.ledger],
          };
        }),

      /**
       * Mark a direct-payment transaction reference as used to prevent replay.
       */
      markTxnUsed: (duplicateKey) =>
        set((state) => {
          if (!duplicateKey || state.usedTxnIds.includes(duplicateKey)) return state;
          return { usedTxnIds: [...state.usedTxnIds, duplicateKey] };
        }),

      removeUsedTxn: (txnKey) =>
        set((state) => ({
          usedTxnIds: state.usedTxnIds.filter((t) => t !== txnKey),
        })),

      clearUsedTxns: () => set({ usedTxnIds: [] }),

      adjustBalance: (deltaSAR) =>
        set((state) => ({
          balance: Number(Math.max(0, state.balance + deltaSAR).toFixed(2)),
        })),

      isBalanceSufficient: (sarAmount) => get().balance >= sarAmount,
    }),
    {
      name: 'raseed-wallet-storage',
    }
  )
);
