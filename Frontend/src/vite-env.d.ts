/// <reference types="vite/client" />

export interface PendingLedgerItem {
  methodId: string;
  amount: number | string;
  txId: string;
}

declare global {
  interface Window {
    SY_VERIFY_DEPOSIT_API?: string;
    SY_PENDING_LEDGER?: PendingLedgerItem[];
  }
}
