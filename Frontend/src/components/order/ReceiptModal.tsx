import { Check } from 'lucide-react';
import Modal from 'react-bootstrap/Modal';
import { buildWhatsappUrl } from '@/lib/utils';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';

export function ReceiptModal() {
  const activeModal = useUiStore((s) => s.activeModal);
  const closeModal = useUiStore((s) => s.closeModal);
  const showToast = useUiStore((s) => s.showToast);

  const receipt = useOrderStore((s) => s.lastReceipt);
  const whatsapp = useCurrencyStore((s) => s.whatsapp);

  const isOpen = activeModal === 'receipt' && Boolean(receipt);
  if (!receipt) return null;

  const handleCopySerial = async () => {
    if (!receipt.serialCode) return;
    try {
      await navigator.clipboard.writeText(receipt.serialCode);
      showToast('تم نسخ كود التنشيط بنجاح');
    } catch {
      showToast('تعذر النسخ التلقائي، يمكنك نسخه يدوياً');
    }
  };

  const handleShareWhatsapp = () => {
    const msg =
      `مرحباً منصة رصيد (RASEED)، أود تأكيد إيصال الشحن الخاص بي:\n` +
      `• رقم الطلب: ${receipt.orderNum}\n` +
      `• الخدمة: ${receipt.appName}\n` +
      `• الباقة: ${receipt.pkgName}\n` +
      `• المعرف: ${receipt.playerId}\n` +
      `• وسيلة الدفع: ${receipt.payMethod}\n` +
      `• المبلغ: ${receipt.amountDisplay}\n` +
      `شكراً لكم.`;

    window.open(buildWhatsappUrl(whatsapp, msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      size="sm"
      centered
      className="raseed-modal"
      aria-labelledby="receiptModalTitle"
    >
      <Modal.Body className="text-center pt-4">
        <div
          className="mx-auto d-grid mb-2"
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

        <div>
          <h3 id="receiptModalTitle" className="fw-bold mb-1" style={{ fontSize: '1.12rem' }}>
            تم تأكيد طلب الشحن بنجاح
          </h3>
          <p className="mb-0 font-monospace fw-bold text-accent-light" style={{ fontSize: '0.84rem' }} dir="ltr">
            رقم العملية: {receipt.orderNum}
          </p>
        </div>

        <div className="receipt-rows">
          <div>
            <span className="k">الخدمة:</span>
            <span className="v">{receipt.appName}</span>
          </div>
          <div>
            <span className="k">الباقة:</span>
            <span className="v">{receipt.pkgName}</span>
          </div>
          <div>
            <span className="k">المعرف:</span>
            <span className="v font-monospace" dir="ltr">{receipt.playerId}</span>
          </div>
          <div>
            <span className="k">طريقة الدفع:</span>
            <span className="v">{receipt.payMethod}</span>
          </div>
          <div>
            <span className="k">المبلغ:</span>
            <span className="v text-brand-light font-monospace" dir="ltr">
              {receipt.amountDisplay}
            </span>
          </div>
        </div>

        {receipt.serialCode && (
          <div className="code-box">
            <div className="mb-2 text-secondary fw-semibold" style={{ fontSize: '0.8rem' }}>
              كود التنشيط / المفتاح الرقمي:
            </div>
            <code dir="ltr">{receipt.serialCode}</code>
            <button
              type="button"
              className="btn btn-ghost btn-sm d-block mx-auto mt-2"
              onClick={handleCopySerial}
            >
              نسخ الكود
            </button>
          </div>
        )}

        <div className="d-flex flex-column gap-2 mt-2">
          <button type="button" className="btn btn-brand" onClick={handleShareWhatsapp}>
            إرسال الإيصال عبر واتساب
          </button>
          <button type="button" className="btn btn-ghost" onClick={closeModal}>
            إغلاق
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
