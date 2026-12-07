import { Package } from 'lucide-react';
import Modal from 'react-bootstrap/Modal';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';

export function OrdersModal() {
  const activeModal = useUiStore((s) => s.activeModal);
  const closeModal = useUiStore((s) => s.closeModal);
  const orders = useOrderStore((s) => s.orders);

  const isOpen = activeModal === 'orders';

  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      size="lg"
      centered
      scrollable
      className="raseed-modal"
      aria-labelledby="ordersModalTitle"
    >
      <Modal.Header closeButton>
        <Modal.Title id="ordersModalTitle" className="fw-bold mb-0" style={{ fontSize: '1.04rem' }}>
          سجل الطلبات والعمليات السابقة
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {orders.length === 0 ? (
          <EmptyState
            icon={<Package size={28} />}
            title="لا توجد طلبات سابقة"
            description="عند إتمام أي شحن أو طلب بطاقة، ستظهر تفاصيل عمليتك هنا فوراً."
            action={
              <button type="button" className="btn btn-brand btn-sm" onClick={closeModal}>
                تصفح المتجر
              </button>
            }
          />
        ) : (
          <div className="d-flex flex-column gap-2">
            {orders.map((o) => (
              <div
                key={`${o.orderNum}-${o.createdAt || o.date}`}
                className="p-3 rounded-2 border d-flex flex-column gap-2"
                style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <strong style={{ fontSize: '0.9rem' }}>{o.appName}</strong>
                  <span dir="ltr" className="font-monospace fw-bold text-accent-light" style={{ fontSize: '0.78rem' }}>
                    {o.orderNum}
                  </span>
                </div>

                <div className="text-secondary" style={{ fontSize: '0.8rem' }}>
                  {o.pkgName} • المعرف: <strong className="text-primary-ink" dir="ltr">{o.playerId}</strong>
                </div>

                <div
                  className="d-flex justify-content-between align-items-center pt-1"
                  style={{ fontSize: '0.76rem', borderTop: '1px dashed var(--border)' }}
                >
                  <span className="text-muted">{o.payMethod}</span>
                  <span dir="ltr" className="font-monospace fw-bold text-brand-light">
                    {o.amountDisplay}
                  </span>
                </div>

                <div className="d-flex justify-content-between align-items-center" style={{ fontSize: '0.72rem' }}>
                  <span className="text-muted">{o.date || 'اليوم'}</span>
                  <Link
                    to={`/track-order?order=${encodeURIComponent(o.orderNum)}`}
                    onClick={closeModal}
                    style={{ fontSize: '0.74rem', fontWeight: 600 }}
                  >
                    تتبع حالة الشحن ←
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
