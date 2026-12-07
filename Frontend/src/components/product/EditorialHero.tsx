import { Link } from 'react-router-dom';
import { LightBeamButton } from '@/components/ui/LightBeamButton';
import { TypingHeadline } from '@/components/ui/TypingHeadline';
import { getUsdToSarRate } from '@/data/exchange-rates';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useUiStore } from '@/stores/useUiStore';

const QUICK_TAGS = [
  { label: 'شدات ببجي', query: 'PUBG Mobile' },
  { label: 'جواهر فري فاير', query: 'Free Fire' },
  { label: 'Google Play', query: 'Google Play' },
  { label: 'ChatGPT Plus', query: 'ChatGPT Plus' },
  { label: 'PlayStation', query: 'PlayStation' },
  { label: 'يلا لودو', query: 'Yalla Ludo' },
];

interface EditorialHeroProps {
  onQuickTag: (query: string) => void;
}

/**
 * Editorial fintech hero with restrained typography, quick-access tags, and live FX telemetry card.
 */
export function EditorialHero({ onQuickTag }: EditorialHeroProps) {
  const rates = useCurrencyStore((s) => s.rates);
  const openModal = useUiStore((s) => s.openModal);

  const usdToSar = getUsdToSarRate(rates);
  const usdToYer = Math.round(usdToSar * (rates.YER || 140));

  return (
    <section className="editorial-hero">
      <div className="editorial-hero-grid">
        <div>
          <div className="noir-eyebrow-pill mb-3">
            <span className="noir-ping-wrap" aria-hidden="true">
              <span className="noir-ping-ring" />
              <span className="noir-ping-dot" />
            </span>
            <span>منصة رصيد — الشحن الرقمي المباشر لليمن والسعودية والعراق ودول الخليج</span>
          </div>

          <TypingHeadline
            primaryText="شحن مباشر للألعاب والبطاقات"
            accentText="بأدق أسعار الصرف اليومية وتسليم آلي فوري"
            charDelayMs={100}
            className="hero-heading"
            showUnderline={false}
          />

          <p className="hero-desc">
            تغطية شاملة لأكثر من 72 لعبة وبطاقة رقمية مع واجهات دفع مخصصة ومطابقة فورية للمحافظ
            اليمنية (جيب، ون كاش، فلوسك، جوالي)، البنوك (الكريمي، القطيبي، الراجحي، الإنماء)،
            كروت سوا وموبايلي، كروت آسيا سيل، وبايننس لباقي الدول.
          </p>

          <div className="hero-quick-tags">
            <span className="text-muted fw-semibold">الأكثر طلباً:</span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag.query}
                type="button"
                className="hero-quick-tag-btn"
                onClick={() => onQuickTag(tag.query)}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        <aside className="hero-telemetry-card" aria-label="مؤشرات المنصة المباشرة">
          <div className="telemetry-metrics-row">
            <div className="stat-item">
              <span className="stat-num text-brand-light" dir="ltr">72</span>
              <span className="stat-label">خدمة ولعبة</span>
            </div>
            <div className="stat-item">
              <span className="stat-num" dir="ltr">&lt; 60 ث</span>
              <span className="stat-label">متوسط التسليم</span>
            </div>
            <div className="stat-item">
              <span className="stat-num" dir="ltr">24/7</span>
              <span className="stat-label">دعم مباشر</span>
            </div>
          </div>

          <div className="d-flex flex-column gap-1">
            <span className="text-muted fw-semibold" style={{ fontSize: '0.72rem' }}>
              سعر الصرف المعتمد حالياً
            </span>
            <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
              <strong dir="ltr" className="font-monospace" style={{ fontSize: '0.88rem' }}>
                1 USD = {usdToSar.toFixed(2)} SAR
              </strong>
              <span className="text-muted" aria-hidden="true">•</span>
              <strong dir="ltr" className="font-monospace text-accent-light" style={{ fontSize: '0.88rem' }}>
                {usdToYer} YER
              </strong>
            </div>
          </div>

          <div className="d-flex gap-2">
            <LightBeamButton
              size="sm"
              className="flex-fill"
              onClick={() => openModal('wallet')}
            >
              شحن المحفظة
            </LightBeamButton>
            <Link to="/track-order" className="btn btn-ghost btn-sm flex-fill">
              تتبع طلبك
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
