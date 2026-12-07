import { Check, Copy, Wallet } from 'lucide-react';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { PaymentMethodCard } from '@/components/checkout/PaymentMethodCard';
import { StepIndicator, type StepItem } from '@/components/checkout/StepIndicator';
import { calculateSarEquivalent, COUNTRY_NAMES } from '@/data/exchange-rates';
import {
  COUNTRY_TABS,
  getMethodAccountNumber,
  getMethodSecondaryInfo,
  getMethodsByCountry,
  PAYMENT_METHODS,
} from '@/data/payment-methods';
import { useCurrency } from '@/hooks/useCurrency';
import {
  cn,
  generateOrderNumber,
  validateTxnForMethod,
  verifyDepositTransaction,
} from '@/lib/utils';
import type { CountryId } from '@/schemas';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

const DEPOSIT_STEPS: StepItem[] = [
  { step: 1, label: 'الدولة والوسيلة' },
  { step: 2, label: 'بيانات التحويل' },
  { step: 3, label: 'تأكيد ومطابقة' },
];

export function DepositWizard() {
  const activeModal = useUiStore((s) => s.activeModal);
  const depositInitialCountry = useUiStore((s) => s.depositInitialCountry);
  const closeModal = useUiStore((s) => s.closeModal);

  if (activeModal !== 'wallet') return null;

  return (
    <DepositWizardDialog
      key={depositInitialCountry}
      initialCountry={depositInitialCountry}
      onClose={closeModal}
    />
  );
}

interface DepositWizardDialogProps {
  initialCountry: CountryId;
  onClose: () => void;
}

interface StatusFeedback {
  tone: 'info' | 'warning' | 'danger';
  message: string;
}

interface DepositSuccessReceipt {
  amountDisplay: string;
  methodName: string;
  txnId: string;
  newBalanceSAR: number;
}

function DepositWizardDialog({ initialCountry, onClose }: DepositWizardDialogProps) {
  const openModal = useUiStore((s) => s.openModal);
  const closeModal = onClose;
  const showToast = useUiStore((s) => s.showToast);

  const balance = useWalletStore((s) => s.balance);
  const usedTxnIds = useWalletStore((s) => s.usedTxnIds);
  const deposit = useWalletStore((s) => s.deposit);
  const addOrder = useOrderStore((s) => s.addOrder);
  const paymentAccounts = useCurrencyStore((s) => s.paymentAccounts);

  const { rates, fmt } = useCurrency();

  const [step, setStep] = useState(1);
  const [country, setCountry] = useState<CountryId>(() => initialCountry || 'ye');
  const [methodId, setMethodId] = useState(() => {
    const list = getMethodsByCountry(initialCountry || 'ye');
    return list[0]?.id || 'jaib';
  });
  const [amountInput, setAmountInput] = useState('');
  const [txnIdInput, setTxnIdInput] = useState('');
  const [verifyStatus, setVerifyStatus] = useState<
    'idle' | 'verifying' | 'matched' | 'failed' | 'duplicate'
  >('idle');
  const [statusFeedback, setStatusFeedback] = useState<StatusFeedback | null>(null);
  const [copiedPrimary, setCopiedPrimary] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<DepositSuccessReceipt | null>(null);

  const methods = getMethodsByCountry(country);
  const activeMethod = PAYMENT_METHODS[methodId] || methods[0];
  const accountNumber = activeMethod ? getMethodAccountNumber(activeMethod, paymentAccounts) : '';
  const secondaryInfo = activeMethod ? getMethodSecondaryInfo(activeMethod, paymentAccounts) : undefined;
  const sarEquivalent = activeMethod
    ? calculateSarEquivalent(Number(amountInput) || 0, activeMethod.currency, rates)
    : 0;

  const handleCountrySelect = (cId: CountryId) => {
    setCountry(cId);
    const list = getMethodsByCountry(cId);
    if (list.length && !list.some((m) => m.id === methodId)) {
      setMethodId(list[0].id);
    }
    setStatusFeedback(null);
  };

  const handleCopy = async (text: string, isPrimary = false) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (isPrimary) {
        setCopiedPrimary(true);
        setTimeout(() => setCopiedPrimary(false), 1600);
      }
      showToast(`تم نسخ الرقم (${text}) بنجاح`);
    } catch {
      showToast(`يرجى النسخ يدوياً: ${text}`);
    }
  };

  const handleSubmitDeposit = async () => {
    if (!activeMethod) return;
    const amtVal = Number(amountInput);

    if (!amtVal || amtVal <= 0) {
      setVerifyStatus('failed');
      setStatusFeedback({
        tone: 'danger',
        message: 'حقل المبلغ (01): يرجى إدخال المبلغ المودع أو فئة الكرت.',
      });
      return;
    }

    if (activeMethod.minAmount && amtVal < activeMethod.minAmount) {
      setVerifyStatus('failed');
      setStatusFeedback({
        tone: 'danger',
        message: `حقل المبلغ (01): الحد الأدنى للإيداع عبر ${activeMethod.name} هو ${activeMethod.minAmount.toLocaleString('en-US')} ${activeMethod.currency}.`,
      });
      return;
    }

    const txnCheck = validateTxnForMethod(activeMethod, txnIdInput);
    if (!txnCheck.ok) {
      setVerifyStatus('failed');
      setStatusFeedback({
        tone: 'danger',
        message: `معرّف العملية (02): ${txnCheck.message}`,
      });
      return;
    }

    setVerifyStatus('verifying');
    setStatusFeedback({
      tone: 'info',
      message: 'جاري التحقق من المبلغ ومعرّف العملية لمطابقة الإيداع...',
    });

    const result = await verifyDepositTransaction({
      method: activeMethod,
      amount: amtVal,
      normalizedTxn: txnCheck.normalized,
      usedTxns: usedTxnIds,
      rates,
    });

    if (!result.matched) {
      setVerifyStatus(result.status);
      setStatusFeedback({
        tone: result.tone,
        message: result.message,
      });
      return;
    }

    const sarEquiv = result.sarAmount;
    const depOrderNum = generateOrderNumber('#DEP');
    const depDate = new Date().toLocaleString('ar-SA');
    const localFormatted = `${amtVal.toLocaleString('en-US')} ${activeMethod.currency}`;

    deposit({
      amountSAR: sarEquiv,
      methodName: activeMethod.name,
      txnId: txnCheck.normalized,
      duplicateKey: result.duplicateKey,
      orderNum: depOrderNum,
      localAmount: localFormatted,
      date: depDate,
    });

    addOrder({
      orderNum: depOrderNum,
      appName: 'إيداع وشحن محفظة',
      pkgName: activeMethod.name,
      playerId: `معرف: ${txnCheck.normalized}`,
      payMethod: activeMethod.name,
      amountDisplay: `+${sarEquiv.toFixed(2)} ر.س (${localFormatted})`,
      amountSAR: sarEquiv,
      status: 'completed',
      date: depDate,
      createdAt: new Date().toISOString(),
    });

    setVerifyStatus('matched');
    setStatusFeedback(null);
    setSuccessReceipt({
      amountDisplay: `+${sarEquiv.toFixed(2)} ر.س (${localFormatted})`,
      methodName: activeMethod.name,
      txnId: txnCheck.normalized,
      newBalanceSAR: balance + sarEquiv,
    });
    setAmountInput('');
    setTxnIdInput('');
    showToast(`تمت مطابقة العملية وإيداع ${sarEquiv.toFixed(2)} ر.س في محفظتك بنجاح`);
  };

  return (
    <Modal
      show
      onHide={closeModal}
      size="lg"
      centered
      scrollable
      className="raseed-modal"
      aria-labelledby="walletModalTitle"
    >
      <Modal.Header closeButton>
        <Modal.Title id="walletModalTitle" className="d-flex align-items-center gap-2 fw-bold mb-0" style={{ fontSize: '1.05rem' }}>
          <Wallet size={19} className="text-brand-light" aria-hidden="true" />
          <span>شحن الرصيد والمحفظة</span>
        </Modal.Title>
      </Modal.Header>

      {!successReceipt && (
        <StepIndicator
          steps={DEPOSIT_STEPS}
          currentStep={step}
          onStepClick={(target) => setStep(target)}
        />
      )}

      <Modal.Body>
        <div
          className="p-3 rounded-3 border"
          style={{
            background: 'var(--surface-2)',
            borderColor: 'var(--border)',
            borderInlineStart: '3.5px solid var(--brand)',
          }}
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <span className="d-block text-secondary fw-semibold" style={{ fontSize: '0.74rem' }}>
                رصيد محفظتك المتاح
              </span>
              <div dir="ltr" className="font-monospace fw-bold text-brand-light fs-4" aria-live="polite">
                {fmt(balance)}
              </div>
            </div>
            <span
              className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-2 fw-bold"
              style={{
                background: 'var(--brand-soft)',
                color: 'var(--brand-light)',
                border: '1px solid var(--brand-border)',
                fontSize: '0.72rem',
              }}
            >
              <span>إيداع ومطابقة فورية • رسوم 0%</span>
            </span>
          </div>
        </div>

        {successReceipt ? (
          <div className="text-center py-2">
            <div
              className="mx-auto d-grid mb-3 fw-bold"
              style={{
                width: 56,
                height: 56,
                placeItems: 'center',
                borderRadius: 'var(--radius-md)',
                background: 'var(--brand-soft)',
                border: '1.5px solid var(--brand)',
                color: 'var(--brand-light)',
              }}
            >
              <Check size={24} aria-hidden="true" />
            </div>
            <h4 className="fw-bold mb-1" style={{ fontSize: '1.15rem' }}>
              تمت مطابقة العملية وإيداع المبلغ بنجاح
            </h4>
            <p className="text-muted mb-3" style={{ fontSize: '0.85rem' }}>
              تم التحقق من الحوالة وتغذية رصيد محفظتك الإلكترونية بشكل فوري وآلي.
            </p>

            <div className="receipt-rows mb-3">
              <div>
                <span className="k">المبلغ المودع:</span>
                <span className="v text-brand-light font-monospace" dir="ltr">
                  {successReceipt.amountDisplay}
                </span>
              </div>
              <div>
                <span className="k">طريقة الدفع:</span>
                <span className="v">{successReceipt.methodName}</span>
              </div>
              <div>
                <span className="k">معرف العملية:</span>
                <span className="v text-accent-light font-monospace" dir="ltr">
                  {successReceipt.txnId}
                </span>
              </div>
              <div>
                <span className="k">رصيد محفظتك الجديد:</span>
                <span className="v text-brand-light font-monospace fs-6" dir="ltr">
                  {fmt(successReceipt.newBalanceSAR)}
                </span>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-ghost flex-fill"
                onClick={() => {
                  setSuccessReceipt(null);
                  setStep(1);
                }}
              >
                إيداع مبلغ آخر
              </button>
              <button type="button" className="btn btn-brand flex-fill" onClick={closeModal}>
                تصفح وشحن الألعاب
              </button>
            </div>
          </div>
        ) : step === 1 ? (
          <div className="d-flex flex-column gap-3">
            <div>
              <div className="step-label">
                <span className="num">1</span>
                <span>حدد الدولة أو المنطقة:</span>
              </div>
              <div className="deposit-country-tabs">
                {COUNTRY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={cn('country-tab', country === tab.id && 'active')}
                    onClick={() => handleCountrySelect(tab.id)}
                  >
                    <span className="d-flex align-items-center justify-content-between w-100 gap-1">
                      <span>{tab.label}</span>
                      <span className="country-code-pill">{tab.code}</span>
                    </span>
                    <span className="text-muted" style={{ fontSize: '0.69rem' }}>
                      {tab.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="step-label">
                <span className="num">2</span>
                <span>اختر وسيلة الإيداع المناسبة:</span>
              </div>
              <PaymentMethodCard
                methods={methods}
                selectedId={activeMethod?.id || ''}
                onSelect={(id) => {
                  setMethodId(id);
                  setStatusFeedback(null);
                }}
              />
            </div>
          </div>
        ) : step === 2 && activeMethod ? (
          <div className="d-flex flex-column gap-3">
            <div className="wizard-context-bar d-flex align-items-center justify-content-between gap-2 flex-wrap">
              <div className="d-flex flex-column">
                <strong style={{ fontSize: '0.86rem' }}>{activeMethod.name}</strong>
                <span className="text-secondary" style={{ fontSize: '0.75rem' }}>
                  {COUNTRY_NAMES[activeMethod.country]} • {activeMethod.currencyName}
                </span>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>
                تغيير الوسيلة
              </button>
            </div>

            <div className="deposit-account-card">
              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-2 fw-bold text-white"
                    style={{ background: 'var(--brand)', fontSize: '0.72rem' }}
                  >
                    <img
                      src={activeMethod.image}
                      alt={activeMethod.name}
                      style={{ width: 18, height: 18, objectFit: 'contain', background: '#fff', borderRadius: 3, padding: 1 }}
                    />
                    <span>{activeMethod.iconText}</span>
                  </span>
                  <strong style={{ fontSize: '0.94rem' }}>{activeMethod.name}</strong>
                </div>
                <span className="font-monospace fw-semibold text-accent-light" style={{ fontSize: '0.74rem' }}>
                  {activeMethod.currency}
                </span>
              </div>

              <span className="d-block text-secondary fw-semibold mb-1" style={{ fontSize: '0.75rem' }}>
                {activeMethod.accountLabel}
              </span>
              <div className="dep-account-row">
                <div className="dep-account-value" dir="ltr">
                  {accountNumber}
                </div>
                {!activeMethod.isCard && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm flex-shrink-0"
                    onClick={() => handleCopy(accountNumber, true)}
                  >
                    <Copy size={13} aria-hidden="true" />
                    <span>{copiedPrimary ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                )}
              </div>

              {secondaryInfo && (
                <div className="dep-account-row mt-2">
                  <div className="dep-account-value text-primary-ink" style={{ fontSize: '0.86rem' }} dir="ltr">
                    {secondaryInfo}
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm flex-shrink-0"
                    onClick={() => handleCopy(secondaryInfo)}
                  >
                    نسخ
                  </button>
                </div>
              )}

              <div className="text-secondary mt-2" style={{ fontSize: '0.8rem' }}>
                اسم المستلم: <strong className="text-primary-ink">{activeMethod.accountName}</strong>
              </div>

              <div className="dep-info-grid">
                <div className="dep-info-cell">
                  <span>الحد الأدنى</span>
                  <strong dir="ltr">
                    {activeMethod.minAmount.toLocaleString('en-US')} {activeMethod.currency}
                  </strong>
                </div>
                <div className="dep-info-cell">
                  <span>رسوم الإيداع</span>
                  <strong>0% مجاني</strong>
                </div>
                <div className="dep-info-cell">
                  <span>وقت التوثيق</span>
                  <strong>فوري</strong>
                </div>
              </div>

              <div className="dep-instructions">{activeMethod.instructions}</div>
            </div>
          </div>
        ) : (
          activeMethod && (
            <div className="d-flex flex-column gap-3">
              <div className="wizard-context-bar d-flex align-items-center justify-content-between gap-2 flex-wrap">
                <div className="d-flex flex-column">
                  <strong style={{ fontSize: '0.86rem' }}>{activeMethod.name}</strong>
                  <span className="text-secondary font-monospace" style={{ fontSize: '0.75rem' }} dir="ltr">
                    {activeMethod.isCard ? activeMethod.currencyName : accountNumber}
                  </span>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(2)}>
                  عرض بيانات التحويل
                </button>
              </div>

              <div className="deposit-rectangles-box">
                <div className="border-bottom pb-2 mb-3" style={{ borderColor: 'var(--border)' }}>
                  <div className="step-label mb-1">
                    <span className="num">3</span>
                    <span>أدخل بيانات الإيداع للمطابقة الفورية:</span>
                  </div>
                  <small className="text-muted">
                    بعد إدخال المبلغ ومعرّف العملية ومطابقتهما، يُضاف الرصيد لمحفظتك مباشرة.
                  </small>
                </div>

                <div className="deposit-two-rects-grid">
                  <div className="deposit-rect-item">
                    <label
                      htmlFor="depositAmountInput"
                      className="form-label d-flex justify-content-between align-items-center gap-1"
                    >
                      <span>
                        <span className="rect-badge">01</span> المبلغ المودع
                      </span>
                      <span className="font-monospace text-accent-light" style={{ fontSize: '0.71rem' }}>
                        {activeMethod.currencyName}
                      </span>
                    </label>
                    <input
                      id="depositAmountInput"
                      type="number"
                      min="1"
                      step="any"
                      dir="ltr"
                      className="form-control font-monospace fw-semibold"
                      placeholder="مثال: 10000"
                      value={amountInput}
                      onChange={(e) => {
                        setAmountInput(e.target.value);
                        if (statusFeedback) setStatusFeedback(null);
                      }}
                    />

                    <div
                      className="mt-2 px-2 py-1 rounded-1 border d-inline-block"
                      style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', fontSize: '0.75rem' }}
                    >
                      المعادل في محفظتك:{' '}
                      <strong dir="ltr" className="text-brand-light font-monospace">
                        {sarEquivalent.toFixed(2)} ر.س
                      </strong>
                    </div>

                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {activeMethod.defaultAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          className="quick-amt-btn"
                          onClick={() => {
                            setAmountInput(String(amt));
                            if (statusFeedback) setStatusFeedback(null);
                          }}
                        >
                          +{amt.toLocaleString('en-US')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="deposit-rect-item">
                    <label htmlFor="depositTxnIdInput" className="form-label">
                      <span className="rect-badge">02</span> معرّف العملية
                    </label>
                    <input
                      id="depositTxnIdInput"
                      type="text"
                      dir="ltr"
                      className="form-control font-monospace fw-semibold"
                      placeholder={activeMethod.placeholderTxn}
                      value={txnIdInput}
                      onChange={(e) => {
                        setTxnIdInput(e.target.value);
                        if (statusFeedback) setStatusFeedback(null);
                      }}
                      autoComplete="off"
                    />
                    <small className="text-muted mt-2 d-block" style={{ fontSize: '0.74rem', lineHeight: 1.55 }}>
                      {activeMethod.txnHint}
                    </small>
                  </div>
                </div>
              </div>

              {statusFeedback && (
                <div
                  className={`p-2 px-3 rounded border small fw-semibold bg-${statusFeedback.tone} bg-opacity-10 border-${statusFeedback.tone} text-${statusFeedback.tone}`}
                  role="alert"
                  aria-live="assertive"
                >
                  {statusFeedback.message}
                </div>
              )}
            </div>
          )
        )}
      </Modal.Body>

      {!successReceipt && (
        <Modal.Footer className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            {step > 1 && (
              <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                السابق
              </button>
            )}
            {step === 1 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => openModal('orders')}
              >
                سجل العمليات
              </button>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            {step < 3 ? (
              <button type="button" className="btn btn-brand px-4" onClick={() => setStep(step + 1)}>
                {step === 1 ? 'التالي: بيانات التحويل' : 'تم التحويل — المتابعة للتأكيد'}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-brand px-4"
                disabled={verifyStatus === 'verifying'}
                onClick={handleSubmitDeposit}
              >
                {verifyStatus === 'verifying'
                  ? 'جاري مطابقة العملية...'
                  : 'تأكيد ومطابقة الإيداع فوراً'}
              </button>
            )}
          </div>
        </Modal.Footer>
      )}
    </Modal>
  );
}
