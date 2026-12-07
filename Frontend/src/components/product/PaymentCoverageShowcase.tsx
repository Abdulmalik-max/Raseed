import { LightBeamButton } from '@/components/ui/LightBeamButton';
import { PAYMENT_SHOWCASE_REGIONS } from '@/data/payment-methods';
import { useUiStore } from '@/stores/useUiStore';

export function PaymentCoverageShowcase() {
  const openDepositModal = useUiStore((s) => s.openDepositModal);

  return (
    <section className="payment-coverage-showcase" aria-label="طرق الدفع والشحن المعتمدة">
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-2 mb-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ fontSize: '1.12rem' }}>
            وسائل دفع محلية في اليمن والسعودية والعراق ودول الخليج
          </h2>
          <p className="text-secondary mb-0" style={{ fontSize: '0.84rem' }}>
            بوابات إيداع وشحن مؤتمتة بدون رسوم إضافية — اختر منطقتك للبدء بالإيداع الفوري.
          </p>
        </div>
        <LightBeamButton
          size="sm"
          className="align-self-start align-self-md-end flex-shrink-0"
          onClick={() => openDepositModal('ye')}
        >
          شحن المحفظة الآن
        </LightBeamButton>
      </div>

      <div className="pcs-cards-grid">
        {PAYMENT_SHOWCASE_REGIONS.map((region) => (
          <button
            key={region.id}
            type="button"
            className="pcs-region-card"
            onClick={() => openDepositModal(region.id)}
            title={`شحن المحفظة عبر وسائل ${region.name}`}
          >
            <div className="d-flex align-items-center gap-2">
              <span style={{ fontSize: '1.3rem', lineHeight: 1 }} aria-hidden="true">
                {region.flag}
              </span>
              <div>
                <strong className="d-block" style={{ fontSize: '0.88rem', fontFamily: 'var(--font-display)' }}>
                  {region.name}
                </strong>
                <small className="text-muted" style={{ fontSize: '0.71rem' }}>
                  {region.meta}
                </small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-1 flex-wrap">
              {region.items.map((item) => (
                <div key={item.name} className="pcs-logo-item">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
