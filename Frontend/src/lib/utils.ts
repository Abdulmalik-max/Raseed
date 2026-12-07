import { calculateSarEquivalent } from '@/data/exchange-rates';
import type { ExchangeRates, PaymentMethod } from '@/schemas';

/**
 * Merge class names cleanly, filtering falsy values.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Generate a 6-digit RASEED order reference.
 */
export function generateOrderNumber(prefix: '#' | '#DEP' | '#M' = '#'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${num}`;
}

/**
 * Generate a realistic digital activation code XXXX-XXXX-XXXX.
 */
export function generateSerialCode(): string {
  const segment = () => Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X');
  return `${segment()}-${segment()}-${segment()}`;
}

export type TxnValidationResult =
  | { ok: true; normalized: string; message?: undefined }
  | { ok: false; normalized?: undefined; message: string };

/**
 * Validate transaction ID or prepaid card PIN for a payment method.
 */
export function validateTxnForMethod(method: PaymentMethod, rawTxn: string): TxnValidationResult {
  const trimmed = (rawTxn || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      message: 'يرجى إدخال معرّف العملية (رقم الحوالة أو الإشعار أو كود الكرت).',
    };
  }
  if (method.isCard) {
    const digitsOnly = trimmed.replace(/[\s-]+/g, '');
    if (!/^\d{12,18}$/.test(digitsOnly)) {
      return {
        ok: false,
        message: `كود ${method.name} غير صالح. يجب أن يتكون من 12 إلى 18 رقماً بدون حروف.`,
      };
    }
    return { ok: true, normalized: digitsOnly };
  }
  const cleaned = trimmed.replace(/\s+/g, '');
  if (cleaned.length < 5 || !/^[A-Za-z0-9._:-]+$/.test(cleaned)) {
    return {
      ok: false,
      message: 'معرّف العملية يجب أن يتكون من 5 أحرف أو أرقام إنجليزية على الأقل بدون رموز غير صالحة.',
    };
  }
  return { ok: true, normalized: cleaned.toUpperCase() };
}

export interface VerifyDepositParams {
  method: PaymentMethod;
  amount: number;
  normalizedTxn: string;
  usedTxns: string[];
  rates: ExchangeRates;
}

export type VerifyDepositResult =
  | {
      status: 'matched';
      matched: true;
      duplicateKey: string;
      sarAmount: number;
      tone?: undefined;
      message?: undefined;
    }
  | {
      status: 'duplicate' | 'failed';
      matched: false;
      tone: 'warning' | 'danger';
      message: string;
      duplicateKey?: undefined;
      sarAmount?: undefined;
    };

/**
 * Verify a deposit or direct payment transaction against duplicate list and optional API/ledger.
 * Returns explicit verification status constants.
 */
export async function verifyDepositTransaction({
  method,
  amount,
  normalizedTxn,
  usedTxns,
  rates,
}: VerifyDepositParams): Promise<VerifyDepositResult> {
  const duplicateKey = `${method.id}:${normalizedTxn}`.toLowerCase();

  if (usedTxns.includes(duplicateKey) || usedTxns.includes(normalizedTxn.toLowerCase())) {
    return {
      status: 'duplicate',
      matched: false,
      tone: 'warning',
      message: 'تم استخدام معرّف العملية هذا مسبقاً. يرجى التحقق من رقم الحوالة الجديد.',
    };
  }

  if (
    typeof window !== 'undefined' &&
    typeof window.SY_VERIFY_DEPOSIT_API === 'string' &&
    window.SY_VERIFY_DEPOSIT_API.trim()
  ) {
    try {
      const res = await fetch(window.SY_VERIFY_DEPOSIT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          methodId: method.id,
          country: method.country,
          currency: method.currency,
          amount,
          transactionId: normalizedTxn,
        }),
      });
      const data = (await res.json()) as {
        matched?: boolean;
        message?: string;
        sarAmount?: number | string;
      };
      if (!res.ok || !data.matched) {
        return {
          status: 'failed',
          matched: false,
          tone: 'danger',
          message:
            data.message ||
            'لم يتم العثور على عملية مطابقة للمبلغ ومعرّف العملية في السجل البنكي.',
        };
      }
      return {
        status: 'matched',
        matched: true,
        duplicateKey,
        sarAmount:
          Number(data.sarAmount) || calculateSarEquivalent(amount, method.currency, rates),
      };
    } catch {
      return {
        status: 'failed',
        matched: false,
        tone: 'danger',
        message: 'تعذر الاتصال بخادم التحقق حالياً. يرجى المحاولة مرة أخرى بعد لحظات.',
      };
    }
  }

  if (
    typeof window !== 'undefined' &&
    Array.isArray(window.SY_PENDING_LEDGER) &&
    window.SY_PENDING_LEDGER.length > 0
  ) {
    const match = window.SY_PENDING_LEDGER.find(
      (item) =>
        item.methodId === method.id &&
        Number(item.amount) === Number(amount) &&
        String(item.txId).trim().toUpperCase() === normalizedTxn
    );
    if (!match) {
      return {
        status: 'failed',
        matched: false,
        tone: 'danger',
        message: 'البيانات غير مطابقة لسجل الإيداعات. تأكد من المبلغ ومعرّف العملية وأعد المحاولة.',
      };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    status: 'matched',
    matched: true,
    duplicateKey,
    sarAmount: calculateSarEquivalent(amount, method.currency, rates),
  };
}

/**
 * Build a WhatsApp support or receipt URL.
 */
export function buildWhatsappUrl(phone: string, message = ''): string {
  const cleanPhone = String(phone || '967774060647').replace(/[^0-9]/g, '');
  if (!message) return `https://wa.me/${cleanPhone}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
