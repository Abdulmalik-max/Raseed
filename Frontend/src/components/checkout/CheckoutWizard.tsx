import { Copy } from 'lucide-react';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { PackageSelector } from '@/components/checkout/PackageSelector';
import { PaymentMethodCard } from '@/components/checkout/PaymentMethodCard';
import { PlayerIdInput } from '@/components/checkout/PlayerIdInput';
import { StepIndicator, type StepItem } from '@/components/checkout/StepIndicator';
import { formatDirectPayAmount } from '@/data/exchange-rates';
import {
  COUNTRY_TABS,
  getMethodAccountNumber,
  getMethodsByCountry,
  PAY_LABELS,
  PAYMENT_METHODS,
} from '@/data/payment-methods';
import { useCurrency } from '@/hooks/useCurrency';
import {
  cn,
  generateOrderNumber,
  generateSerialCode,
  validateTxnForMethod,
  verifyDepositTransaction,
} from '@/lib/utils';
import type { CountryId, Product } from '@/schemas';
import { useCartStore } from '@/stores/useCartStore';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

const CHECKOUT_STEPS: StepItem[] = [
  { step: 1, label: 'الباقة وبيانات الحساب' },
  { step: 2, label: 'الدفع والتأكيد' },
];

export function CheckoutWizard() {
  const activeModal = useUiStore((s) => s.activeModal);
  const closeModal = useUiStore((s) => s.closeModal);
  const product = useCartStore((s) => s.activeProduct);
  const isOpen = activeModal === 'topup' && Boolean(product);

  if (!isOpen || !product) return null;

  return <CheckoutWizardDialog key={product.id} product={product} onClose={closeModal} />;
}

interface CheckoutWizardDialogProps {
  product: Product;
  onClose: () => void;
}

function CheckoutWizardDialog({ product, onClose }: CheckoutWizardDialogProps) {
  const openModal = useUiStore((s) => s.openModal);
  const showToast = useUiStore((s) => s.showToast);

  const selectedPackage = useCartStore((s) => s.selectedPackage);
  const selectPackage = useCartStore((s) => s.selectPackage);

  const balance = useWalletStore((s) => s.balance);
  const usedTxnIds = useWalletStore((s) => s.usedTxnIds);
  const deduct = useWalletStore((s) => s.deduct);
  const markTxnUsed = useWalletStore((s) => s.markTxnUsed);

  const profilePhone = useOrderStore((s) => s.profile.phone);
  const addOrder = useOrderStore((s) => s.addOrder);

  const paymentAccounts = useCurrencyStore((s) => s.paymentAccounts);
  const { currency, rates, fmt } = useCurrency();

  const [step, setStep] = useState(1);
  const [playerId, setPlayerId] = useState('');
  const [contact, setContact] = useState(() => profilePhone || '');
  const [playerError, setPlayerError] = useState('');
  const [payMode, setPayMode] = useState<'wallet' | 'direct'>('wallet');
  const [directCountry, setDirectCountry] = useState<CountryId>('ye');
  const [directMethodId, setDirectMethodId] = useState('jaib');
  const [directTxnId, setDirectTxnId] = useState('');
  const [verifyStatus, setVerifyStatus] = useState<
    'idle' | 'verifying' | 'matched' | 'failed' | 'duplicate'
  >('idle');
  const [verifyError, setVerifyError] = useState('');

  const closeModal = onClose;

  const totalSAR = selectedPackage?.priceSAR || product.priceSAR;
  const walletEnough = balance >= totalSAR;
  const countryMethods = getMethodsByCountry(directCountry);
  const activeMethod = PAYMENT_METHODS[directMethodId] || countryMethods[0];
  const accountNumber = activeMethod ? getMethodAccountNumber(activeMethod, paymentAccounts) : '';

  const handleCountryChange = (countryId: CountryId) => {
    setDirectCountry(countryId);
    const methods = getMethodsByCountry(countryId);
    if (methods.length && !methods.some((m) => m.id === directMethodId)) {
      setDirectMethodId(methods[0].id);
    }
    setDirectTxnId('');
    setVerifyError('');
  };

  const handleNextStep = () => {
    if (!playerId.trim()) {
      setPlayerError('الرجاء إدخال معرف اللاعب أو رقم الحساب أولاً للمتابعة.');
      return;
    }
    setPlayerError('');
    setStep(2);
  };

  const handleCopyAccount = async () => {
    if (!accountNumber || activeMethod?.isCard) return;
    try {
      await navigator.clipboard.writeText(accountNumber);
      showToast(`تم نسخ الرقم (${accountNumber}) بنجاح`);
    } catch {
      showToast(`الرقم: ${accountNumber}`);
    }
  };

  const handleConfirmOrder = async () => {
    const trimmedTarget = playerId.trim();
    if (!trimmedTarget) {
      setStep(1);
      setPlayerError('الرجاء إدخال معرف اللاعب أو رقم الحساب أولاً.');
      return;
    }

    let directTxnNormalized = '';

    if (payMode === 'direct') {
      const check = validateTxnForMethod(activeMethod, directTxnId);
      if (!check.ok) {
        setVerifyStatus('failed');
        setVerifyError(check.message);
        showToast(check.message);
        return;
      }

      setVerifyStatus('verifying');
      setVerifyError('');

      const result = await verifyDepositTransaction({
        method: activeMethod,
        amount: totalSAR,
        normalizedTxn: check.normalized,
        usedTxns: usedTxnIds,
        rates,
      });

      if (!result.matched) {
        setVerifyStatus(result.status);
        setVerifyError(result.message);
        showToast(result.message);
        return;
      }

      setVerifyStatus('matched');
      markTxnUsed(result.duplicateKey);
      directTxnNormalized = check.normalized;
    } else {
      if (!walletEnough) {
        showToast('رصيد المحفظة غير كافٍ، يرجى شحن الرصيد أولاً أو اختيار الدفع المباشر');
        return;
      }
    }

    const orderNum = generateOrderNumber('#');
    const amountDisplay = fmt(totalSAR);
    const orderDate = new Date().toLocaleString('ar-SA');
    const chosenMethodKey = payMode === 'wallet' ? 'wallet' : activeMethod.id;
    const payLabel = PAY_LABELS[chosenMethodKey] || 'دفع إلكتروني معتمد';

    if (payMode === 'wallet') {
      deduct({
        amountSAR: totalSAR,
        methodLabel: PAY_LABELS.wallet,
        details: `${product.name} — ${selectedPackage?.name || ''}`,
        target: trimmedTarget,
        localAmount: amountDisplay,
        orderNum,
        date: orderDate,
      });
    }

    const serialCode = product.hasCode ? generateSerialCode() : undefined;

    addOrder({
      orderNum,
      appName: product.name,
      pkgName: selectedPackage?.name || 'الباقة الأساسية',
      playerId: directTxnNormalized
        ? `${trimmedTarget} (معرف التحويل: ${directTxnNormalized})`
        : trimmedTarget,
      payMethod: directTxnNormalized ? `${payLabel} [معرف: ${directTxnNormalized}]` : payLabel,
      amountDisplay,
      amountSAR: totalSAR,
      status: 'completed',
      serialCode,
      date: orderDate,
      createdAt: new Date().toISOString(),
      contact: contact.trim() || undefined,
    });

    openModal('receipt');
    showToast('تم تأكيد طلبك وتسليمه بنجاح');
  };

  return (
    <Modal
      show
      onHide={closeModal}
      size="lg"
      centered
      scrollable
      className="raseed-modal"
      aria-labelledby="checkoutModalTitle"
    >
      <Modal.Header closeButton>
        <div className="d-flex align-items-center gap-3 min-w-0">
          <div
            className="rounded-2 border overflow-hidden flex-shrink-0"
            style={{ width: 44, height: 44, background: 'var(--surface-2)', borderColor: 'var(--border)' }}
          >
            <img src={product.image} alt={product.name} className="w-100 h-100 object-fit-cover" />
          </div>
          <div className="min-w-0">
            <div className="d-flex align-items-center gap-2">
              <Modal.Title id="checkoutModalTitle" className="fw-bold text-truncate mb-0" style={{ fontSize: '1.05rem' }}>
                {product.name}
              </Modal.Title>
              {product.isNew && (
                <span className="badge-new position-static">جديد</span>
              )}
            </div>
            <div className="d-flex align-items-center gap-2 mt-1 small text-muted">
              <span>{product.categoryLabel}</span>
              <span>•</span>
              <span className="text-brand-light fw-semibold">تسليم آلي فوري</span>
            </div>
          </div>
        </div>
      </Modal.Header>

      <StepIndicator
        steps={CHECKOUT_STEPS}
        currentStep={step}
        onStepClick={(target) => setStep(target)}
      />

      <Modal.Body>
        {step === 1 ? (
          <div className="d-flex flex-column gap-3">
            <PackageSelector
              packages={product.packages}
              selectedPackageId={selectedPackage?.id}
              onSelect={selectPackage}
            />

            <PlayerIdInput
              product={product}
              playerId={playerId}
              onPlayerIdChange={(v) => {
                setPlayerId(v);
                if (playerError) setPlayerError('');
              }}
              contact={contact}
              onContactChange={setContact}
              error={playerError}
              onCloseModal={closeModal}
            />
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            <div className="wizard-context-bar d-flex align-items-center justify-content-between gap-2 flex-wrap">
              <div className="d-flex flex-column">
                <strong style={{ fontSize: '0.86rem' }}>
                  {product.name} — {selectedPackage?.name}
                </strong>
                <span className="text-secondary" style={{ fontSize: '0.76rem' }}>
                  المعرف / الحساب: {playerId}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setStep(1)}
              >
                تعديل البيانات
              </button>
            </div>

            <div>
              <div className="step-label">
                <span className="num">3</span>
                <span>اختر طريقة الدفع:</span>
              </div>
              <div className="checkout-mode-grid">
                <button
                  type="button"
                  className={cn('checkout-mode-card', payMode === 'wallet' && 'active')}
                  onClick={() => setPayMode('wallet')}
                >
                  <span className="d-flex align-items-center justify-content-between w-100 fw-bold" style={{ fontSize: '0.86rem' }}>
                    <span>رصيد المحفظة الإلكترونية</span>
                    <span className="country-code-pill">RASEED</span>
                  </span>
                  <span className="text-secondary" style={{ fontSize: '0.75rem' }}>
                    خصم فوري بدون إدخال رقم حوالة
                  </span>
                </button>

                <button
                  type="button"
                  className={cn('checkout-mode-card', payMode === 'direct' && 'active')}
                  onClick={() => setPayMode('direct')}
                >
                  <span className="d-flex align-items-center justify-content-between w-100 fw-bold" style={{ fontSize: '0.86rem' }}>
                    <span>الدفع المباشر (حسب الدولة)</span>
                    <span className="country-code-pill">YE / SA / IQ / INTL</span>
                  </span>
                  <span className="text-secondary" style={{ fontSize: '0.75rem' }}>
                    محافظ اليمن، البنوك، كروت الشحن، بايننس
                  </span>
                </button>
              </div>
            </div>

            {payMode === 'wallet' ? (
              <div className="checkout-wallet-box">
                <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                  <div>
                    <div className="small text-muted">رصيدك المتاح في الموقع</div>
                    <strong dir="ltr" className="text-brand-light font-monospace fs-5">
                      {fmt(balance)}
                    </strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => openModal('wallet')}
                  >
                    شحن رصيد المحفظة
                  </button>
                </div>

                <div className="small text-secondary mt-2 pt-2 border-top" style={{ borderColor: 'var(--border)' }}>
                  {walletEnough
                    ? `الرصيد المتبقي بعد إتمام الطلب: ${fmt(balance - totalSAR)}`
                    : `المبلغ الناقص لإتمام الطلب: ${fmt(totalSAR - balance)}`}
                </div>

                {!walletEnough && (
                  <div className="text-danger mt-2 fw-semibold" style={{ fontSize: '0.78rem' }} role="alert">
                    رصيد محفظتك غير كافٍ لهذا الطلب. يرجى شحن الرصيد أولاً أو التبديل إلى &quot;الدفع المباشر&quot; أعلاه.
                  </div>
                )}
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                <div>
                  <span className="form-label d-block">حدد الدولة:</span>
                  <div className="deposit-country-tabs">
                    {COUNTRY_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        className={cn('country-tab', directCountry === tab.id && 'active')}
                        onClick={() => handleCountryChange(tab.id)}
                      >
                        <span className="d-flex align-items-center justify-content-between w-100 gap-1">
                          <span>{tab.label}</span>
                          <span className="country-code-pill">{tab.code}</span>
                        </span>
                        <span className="text-muted" style={{ fontSize: '0.69rem' }}>
                          {tab.directSub}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="form-label d-block">اختر وسيلة الدفع:</span>
                  <PaymentMethodCard
                    methods={countryMethods}
                    selectedId={activeMethod?.id || ''}
                    onSelect={(id) => {
                      setDirectMethodId(id);
                      setDirectTxnId('');
                      setVerifyError('');
                    }}
                  />
                </div>

                {activeMethod && (
                  <div className="deposit-rectangles-box">
                    <div className="deposit-account-card mb-3" style={{ background: 'var(--surface)' }}>
                      <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                        <span className="d-inline-flex align-items-center gap-2 fw-bold" style={{ fontSize: '0.86rem' }}>
                          <img
                            src={activeMethod.image}
                            alt={activeMethod.name}
                            style={{ width: 24, height: 24, objectFit: 'contain', background: '#fff', borderRadius: 4, padding: 2 }}
                          />
                          <span>بيانات التحويل عبر {activeMethod.name}</span>
                        </span>

                        {!activeMethod.isCard && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={handleCopyAccount}
                          >
                            <Copy size={13} aria-hidden="true" />
                            <span>نسخ الرقم</span>
                          </button>
                        )}
                      </div>

                      <div className="dep-account-value mb-1" dir="ltr">
                        {accountNumber}
                      </div>
                      <small className="text-secondary d-block" style={{ fontSize: '0.76rem', lineHeight: 1.55 }}>
                        اسم المستلم: {activeMethod.accountName} • {activeMethod.instructions}
                      </small>
                    </div>

                    <div className="deposit-two-rects-grid">
                      <div className="deposit-rect-item">
                        <label htmlFor="topupDirectAmount" className="form-label" style={{ fontSize: '0.77rem' }}>
                          <span className="rect-badge">01</span> المبلغ المطلوب تحويله:
                        </label>
                        <input
                          id="topupDirectAmount"
                          type="text"
                          className="form-control form-control-sm font-monospace"
                          readOnly
                          value={formatDirectPayAmount(totalSAR, activeMethod.currency, currency, rates)}
                        />
                      </div>

                      <div className="deposit-rect-item">
                        <label htmlFor="topupDirectTxnId" className="form-label" style={{ fontSize: '0.77rem' }}>
                          <span className="rect-badge">02</span> معرّف العملية / كود الكرت:
                        </label>
                        <input
                          id="topupDirectTxnId"
                          type="text"
                          dir="ltr"
                          className={`form-control form-control-sm font-monospace ${verifyError ? 'is-invalid' : ''}`}
                          placeholder={activeMethod.placeholderTxn}
                          value={directTxnId}
                          onChange={(e) => {
                            setDirectTxnId(e.target.value);
                            if (verifyError) setVerifyError('');
                          }}
                          autoComplete="off"
                        />
                      </div>
                    </div>

                    {verifyError && (
                      <div className="text-danger small fw-semibold mt-2" role="alert">
                        ⚠ {verifyError}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="d-flex align-items-center justify-content-between">
        <div className="d-flex flex-column">
          <span className="text-muted fw-semibold" style={{ fontSize: '0.73rem' }}>
            الإجمالي المطلوب
          </span>
          <span dir="ltr" className="fw-bold font-monospace text-brand-light fs-5">
            {fmt(totalSAR)}
          </span>
        </div>

        <div className="d-flex align-items-center gap-2">
          {step === 2 && (
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
              السابق
            </button>
          )}

          {step === 1 ? (
            <button type="button" className="btn btn-brand px-4" onClick={handleNextStep}>
              المتابعة للدفع
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-brand px-4"
              disabled={verifyStatus === 'verifying'}
              onClick={handleConfirmOrder}
            >
              {verifyStatus === 'verifying' ? 'جاري التحقق من الدفع...' : 'تأكيد وإتمام الشحن'}
            </button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
}
