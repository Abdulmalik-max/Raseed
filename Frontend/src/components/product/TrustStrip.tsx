const TRUST_ITEMS = [
  { text: 'شحن فوري لليمن والسعودية والعراق ودول الخليج', accent: false },
  { text: 'إيداع مباشر برسوم 0% عبر 12 وسيلة إقليمية', accent: true },
  { text: 'بطاقات وأكواد رقمية أصلية 100%', accent: false },
  { text: 'ضمان استرجاع كامل وفوري عند تعثر الطلب', accent: true },
];

export function TrustStrip() {
  return (
    <div className="trust-strip" aria-label="مميزات منصة رصيد">
      {TRUST_ITEMS.map((item) => (
        <span key={item.text} className="trust-badge-item">
          <span className={item.accent ? 'dot accent' : 'dot'} aria-hidden="true" />
          <span>{item.text}</span>
        </span>
      ))}
    </div>
  );
}
