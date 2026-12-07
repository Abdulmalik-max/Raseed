import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';

const PILLARS = [
  {
    num: '01',
    title: 'تنفيذ آلي في أقل من 60 ثانية',
    body: 'ربط برمجي مباشر (API) مع خوادم الألعاب العالمية لشحن الحساب بالمعرف فوراً دون انتظار أو تأخير يدوي.',
  },
  {
    num: '02',
    title: 'تغطية إقليمية شاملة',
    body: 'شحن متاح ومصمم خصيصاً لليمن، السعودية، العراق، ودول الخليج، مع احتساب أدق أسعار الصرف اللحظية.',
  },
  {
    num: '03',
    title: 'أمان كامل وضمان 100%',
    body: 'لا نطلب إطلاقاً كلمات مرور حساباتك. الشحن يتم بالمعرف العام مع التزام تام بالتعويض في حال تعثر أي عملية.',
  },
];

export default function AboutPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="row justify-content-center py-3">
      <div className="col-12 col-lg-9">
        <div className="text-center mb-5">
          <div className="hero-tag-strip mx-auto mb-2">
            <span className="hero-tag-text">رؤيتنا وهويتنا الرقمية</span>
          </div>
          <h1 className="hero-heading">عن منصة &quot;رصيد&quot; (RASEED)</h1>
          <p className="text-secondary mx-auto" style={{ fontSize: '0.94rem', maxWidth: '680px', lineHeight: 1.75 }}>
            المنصة الإقليمية المتخصصة في خدمات الشحن الرقمي المباشر وبطاقات الألعاب، المخصصة لخدمة
            المستخدمين واللاعبين في <strong>اليمن والمملكة العربية السعودية وجمهورية العراق ودول الخليج العربي</strong>.
          </p>
        </div>

        <section className="editorial-hero mb-4">
          <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.2rem' }}>
            قصة منصة &quot;رصيد&quot; وغايتنا
          </h2>
          <p className="text-secondary" style={{ fontSize: '0.91rem', lineHeight: 1.85 }}>
            انطلقت منصة <strong>رصيد</strong> لتقديم حل تقني موثوق يربط اللاعبين والمشترين في{' '}
            <strong>اليمن والسعودية والعراق وكافة دول الخليج العربي</strong> بأفضل مزودي الألعاب
            والخدمات العالمية، مع تجنب صعوبات التحويل المصرفي وفروق أسعار الصرف غير الدقيقة وتأخر استلام الأكواد.
          </p>
          <p className="text-secondary mb-0" style={{ fontSize: '0.91rem', lineHeight: 1.85 }}>
            نوفر تكاملاً عملياً مع وسائل الدفع الأكثر استخداماً: المحافظ اليمنية (جيب، ون كاش، فلوسك،
            جوالي)، البنوك اليمنية (الكريمي، القطيبي)، البنوك السعودية والخليجية (الراجحي، الإنماء)، كروت
            الشحن المباشرة (سوا STC، موبايلي)، كروت آسيا سيل في العراق، بالإضافة إلى التحويل الدولي عبر
            بايننس Binance Pay (USDT).
          </p>
        </section>

        <div className="row g-3 mb-5">
          {PILLARS.map((item) => (
            <div key={item.num} className="col-12 col-md-4">
              <div className="raseed-panel h-100 d-flex flex-column gap-2">
                <span className="font-monospace fw-bold text-brand-light fs-5">{item.num}</span>
                <strong style={{ fontSize: '0.95rem' }}>{item.title}</strong>
                <p className="text-secondary mb-0" style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-stats-panel justify-content-around py-4 mb-5">
          <div className="stat-item">
            <span className="stat-num" dir="ltr">72+</span>
            <span className="stat-label">لعبة وبطاقة معتمدة</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">4 مناطق</span>
            <span className="stat-label">اليمن، السعودية، العراق، الخليج</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num" dir="ltr">99.8%</span>
            <span className="stat-label">نسبة رضا العملاء</span>
          </div>
        </div>

        <div className="text-center">
          <h3 className="fw-bold mb-2" style={{ fontSize: '1.15rem' }}>
            جاهز لتجربة الشحن عبر رصيد؟
          </h3>
          <p className="text-secondary mb-4" style={{ fontSize: '0.88rem' }}>
            اختر لعبتك أو بطاقتك المفضلة وسدد بالطريقة الأنسب لك خلال لحظات.
          </p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            {isAuthenticated ? (
              <Link to="/home" className="btn btn-brand px-4">
                تصفح متجر رصيد
              </Link>
            ) : (
              <>
                <Link to="/accounts/signup" className="btn btn-brand px-4">
                  إنشاء حساب والبدء الآن
                </Link>
                <Link to="/accounts/login" className="btn btn-ghost px-4">
                  تسجيل الدخول
                </Link>
              </>
            )}
            <Link to="/contact" className="btn btn-ghost px-4">
              تواصل مع الدعم الفني
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
