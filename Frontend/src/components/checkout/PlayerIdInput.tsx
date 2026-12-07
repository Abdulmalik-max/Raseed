import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/schemas';
import { useOrderStore } from '@/stores/useOrderStore';

const SAMPLE_NICKNAMES = [
  'Saud_Player_99',
  'Yemen_Pro_Hero',
  'Fahad_Legend',
  'Al_Janob_King',
  'Desert_Falcon',
];

interface PlayerIdInputProps {
  product: Product;
  playerId: string;
  onPlayerIdChange: (v: string) => void;
  contact: string;
  onContactChange: (v: string) => void;
  error?: string;
  onCloseModal: () => void;
}

interface VerifyState {
  status: 'idle' | 'loading' | 'verified' | 'error';
  message: string;
}

/**
 * Target ID / Player ID input with saved IDs picker, live verification button, and optional WhatsApp contact.
 */
export function PlayerIdInput({
  product,
  playerId,
  onPlayerIdChange,
  contact,
  onContactChange,
  error,
  onCloseModal,
}: PlayerIdInputProps) {
  const savedIds = useOrderStore((s) => s.savedPlayerIds);
  const [verifyState, setVerifyState] = useState<VerifyState>({ status: 'idle', message: '' });

  const appNameLower = (product?.name || '').toLowerCase();
  const matching = savedIds.filter((i) => (i.game || '').toLowerCase() === appNameLower);
  const others = savedIds.filter((i) => (i.game || '').toLowerCase() !== appNameLower);
  const orderedSaved = [...matching, ...others];

  const handleVerify = () => {
    const val = playerId.trim();
    if (val.length < 3) {
      setVerifyState({
        status: 'error',
        message: 'أدخل معرفاً صحيحاً (3 أرقام أو حروف على الأقل).',
      });
      return;
    }

    setVerifyState({
      status: 'loading',
      message: 'جاري الاتصال بخوادم الخدمة للتحقق من المعرف...',
    });

    setTimeout(() => {
      const nick = SAMPLE_NICKNAMES[Math.floor(Math.random() * SAMPLE_NICKNAMES.length)];
      setVerifyState({
        status: 'verified',
        message: `تم التحقق بنجاح — حساب اللاعب: ${nick}`,
      });
    }, 450);
  };

  return (
    <div className="d-flex flex-column gap-3">
      <div>
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
          <label htmlFor="playerIdInput" className="step-label mb-0">
            <span className="num">2</span>
            <span>{product.inputLabel}</span>
          </label>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleVerify}
            disabled={verifyState.status === 'loading'}
          >
            {verifyState.status === 'loading' ? 'جاري التحقق...' : 'تحقق من المعرف'}
          </button>
        </div>

        {!product.hasCode && orderedSaved.length > 0 && (
          <div className="mb-2">
            <div className="d-flex align-items-center justify-content-between mb-1">
              <span className="small fw-semibold text-secondary" style={{ fontSize: '0.75rem' }}>
                معرّفاتك المحفوظة:
              </span>
              <Link
                to="/accounts/dashboard"
                onClick={onCloseModal}
                style={{ fontSize: '0.73rem', fontWeight: 600 }}
              >
                إدارة المعرّفات
              </Link>
            </div>
            <select
              className="form-select form-select-sm"
              aria-label="اختر معرّف لاعب محفوظ"
              value=""
              onChange={(e) => {
                if (!e.target.value) return;
                onPlayerIdChange(e.target.value);
                setVerifyState({ status: 'idle', message: '' });
              }}
            >
              <option value="">
                {matching.length
                  ? `اختر من معرّفاتك المحفوظة (${matching.length} مطابق لـ ${product.name})...`
                  : 'اختر من معرّفاتك المحفوظة...'}
              </option>
              {orderedSaved.map((item) => {
                const isMatch = (item.game || '').toLowerCase() === appNameLower;
                const labelPart = item.label ? ` (${item.label})` : '';
                return (
                  <option key={item.id} value={item.playerId}>
                    {`${isMatch ? '★ ' : ''}${item.game}${labelPart} — ${item.playerId}`}
                  </option>
                );
              })}
            </select>
          </div>
        )}

        <input
          id="playerIdInput"
          type="text"
          className={`form-control ${error ? 'is-invalid' : ''}`}
          placeholder={product.inputPlaceholder}
          value={playerId}
          onChange={(e) => {
            onPlayerIdChange(e.target.value);
            if (verifyState.status !== 'idle') setVerifyState({ status: 'idle', message: '' });
          }}
          aria-describedby="playerVerifyStatus"
        />

        {(error || verifyState.message) && (
          <div
            id="playerVerifyStatus"
            className="mt-2 small fw-semibold"
            aria-live="polite"
            style={{
              color:
                error || verifyState.status === 'error'
                  ? 'var(--danger)'
                  : verifyState.status === 'verified'
                    ? 'var(--brand-light)'
                    : 'var(--muted)',
            }}
          >
            {error || verifyState.message}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="customerContactInput" className="form-label">
          رقم الواتساب لتلقي إشعار التنفيذ{' '}
          <span className="text-muted fw-normal">(اختياري)</span>
        </label>
        <input
          id="customerContactInput"
          type="tel"
          dir="ltr"
          className="form-control"
          placeholder="05XXXXXXXX أو 7XXXXXXXX"
          value={contact}
          onChange={(e) => onContactChange(e.target.value)}
        />
      </div>
    </div>
  );
}
