import { Link } from 'react-router-dom';

export default function PrivacyPage() {
  return (
    <div className="row justify-content-center py-3">
      <div className="col-12 col-lg-9">
        <div className="text-center mb-5">
          <div className="hero-tag-strip mx-auto mb-2">
            <span className="hero-tag-text">حماية البيانات والسرية التامة</span>
          </div>
          <h1 className="hero-heading">سياسة الخصوصية وحماية بيانات المستخدم</h1>
          <p className="text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '650px' }}>
            نلتزم بأعلى معايير الأمان والشفافية لحماية خصوصية وسرية بيانات عملائنا في اليمن والمملكة
            العربية السعودية والعراق وكافة دول الخليج العربي.
          </p>
        </div>

        <div className="d-flex flex-column gap-4">
          <article className="editorial-hero mb-0">
            <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.15rem' }}>
              1. المعلومات التي نجمعها
            </h2>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              نحن نجمع الحد الأدنى من المعلومات اللازمة لإتمام وتأكيد عمليات الشحن الرقمي والتواصل معك:
            </p>
            <ul className="text-secondary pe-3 mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              <li><strong>معرف اللاعب العام (Player ID):</strong> لتوجيه الرصيد أو الشدات أو الجواهر إلى حسابك في اللعبة مباشرة.</li>
              <li><strong>رقم الهاتف أو الواتساب (اختياري):</strong> لإرسال إشعار فوري بحالة العملية ورمز الإيصال الرقمي.</li>
              <li><strong>البريد الإلكتروني (عند إنشاء الحساب):</strong> لإدارة محفظتك واستعادة كلمة المرور وسجل طلباتك.</li>
              <li><strong>سجل المعاملات:</strong> أرقام الطلبات والمبالغ وتواريخ العمليات لتسهيل المتابعة وخدمة العملاء.</li>
            </ul>
          </article>

          <article className="editorial-hero mb-0">
            <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.15rem' }}>
              2. ما لا نطلبه ولا نخزنه أبداً
            </h2>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              انطلاقاً من مبدأ الأمان الرقمي الصارم:
            </p>
            <ul className="text-secondary pe-3 mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              <li><strong>كلمات مرور الألعاب:</strong> لا نطلب أبداً كلمة المرور أو تسجيل الدخول بحساب لعبتك أو حسابات السوشيال ميديا.</li>
              <li><strong>البيانات السرية للبطاقات المصرفية (CVV/PIN):</strong> تتم كافة عمليات الدفع الإلكتروني عبر بوابات مصرفية معتمدة ومحمية تشفيرياً ولا نطلع إطلاقاً على أرقام بطاقتك السرية.</li>
            </ul>
          </article>

          <article className="editorial-hero mb-0">
            <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.15rem' }}>
              3. حماية البيانات والتشفير
            </h2>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              يتم تشفير جميع حركات المرور والبيانات المتبادلة بين جهازك وخوادم الموقع باستخدام بروتوكول
              الأمان القياسي <strong>SSL/TLS بترميز 256-bit</strong>. كما نحرص على عدم بيع أو تأجير أو
              مشاركة أي بيانات تخص عملائنا مع أي طرف ثالث لأغراض تسويقية.
            </p>
          </article>

          <article className="editorial-hero mb-0">
            <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.15rem' }}>
              4. ملفات تعريف الارتباط (Cookies) والتخزين المحلي
            </h2>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              يستخدم موقعنا التخزين المحلي (Local Storage) لحفظ تفضيلاتك الأساسية مثل: الوضع
              الليلي/النهاري، اختيار العملة المفضلة (SAR / YER / USD)، ورصيد المحفظة وسجل طلباتك لتسهيل
              تجربة التصفح دون إبطاء الأداء.
            </p>
          </article>

          <article className="editorial-hero mb-0">
            <h2 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.15rem' }}>
              5. حقوقك والتواصل معنا
            </h2>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              يحق لك في أي وقت مراجعة سجل معاملاتك، أو طلب حذف بياناتك أو حسابك من نظامنا، أو الاستفسار عن
              أي بند من بنود الخصوصية عبر التواصل مع فريق الدعم الفني:
            </p>
            <div className="d-flex gap-2 flex-wrap pt-2">
              <a href="mailto:aabdulmalek81@gmail.com" className="btn btn-brand px-4">
                aabdulmalek81@gmail.com
              </a>
              <Link to="/contact" className="btn btn-ghost px-4">
                صفحة اتصل بنا
              </Link>
            </div>
          </article>
        </div>

        <div className="text-center mt-5">
          <Link to="/" className="btn btn-brand px-5">
            العودة إلى المتجر
          </Link>
        </div>
      </div>
    </div>
  );
}
