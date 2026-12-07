import { Link } from 'react-router-dom';
import { buildWhatsappUrl } from '@/lib/utils';
import { useCurrencyStore } from '@/stores/useCurrencyStore';

const TOC_ITEMS = [
  { href: '#sec1', label: '1. آلية تنفيذ الشحن الآلي' },
  { href: '#sec2', label: '2. الدفع وأسعار الصرف' },
  { href: '#sec3', label: '3. الضمان والاسترجاع' },
  { href: '#sec4', label: '4. التحقق من معرف اللاعب' },
  { href: '#sec5', label: '5. الخصوصية وأمان البيانات' },
  { href: '#sec6', label: '6. الدعم والمساعدة المباشرة' },
];

export default function TermsPage() {
  const whatsapp = useCurrencyStore((s) => s.whatsapp);

  return (
    <div className="py-3">
      <div className="text-center mb-4">
        <div className="hero-tag-strip mx-auto mb-2">
          <span className="hero-tag-text">الشفافية وحماية المشتري</span>
        </div>
        <h1 className="hero-heading">وثيقة الشروط والضمان المالي وسياسة التسليم</h1>
        <p className="text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '650px' }}>
          دليل الحقوق والضمانات المعتمدة لعملائنا في اليمن والمملكة العربية السعودية وجمهورية العراق ودول الخليج العربي.
        </p>
      </div>

      <div
        className="raseed-panel text-center mb-4"
        style={{ background: 'var(--surface-2)', borderRadius: 'var(--radius-lg)' }}
      >
        <h2 className="fw-bold mb-2 text-brand-light" style={{ fontSize: '1.2rem' }}>
          الضمان الذهبي — وصول الشحنة أو استرجاع كامل وفوري
        </h2>
        <p className="text-secondary mx-auto mb-0" style={{ maxWidth: '700px', fontSize: '0.9rem', lineHeight: 1.75 }}>
          تلتزم منصة <strong>رصيد (RASEED)</strong> بتعويض المشتري فوراً في حال تعثر وصول أي باقة شحن
          أو كود رقمي لأي سبب فني، مع إعادة كامل المبلغ إلى محفظة العميل أو حسابه دون أي رسوم إضافية.
        </p>
      </div>

      <div className="row g-4">
        <aside className="col-12 col-lg-3">
          <div className="raseed-panel sticky-top" style={{ top: '84px' }}>
            <h3 className="mb-3 fw-bold" style={{ fontSize: '0.92rem' }}>
              فهرس البنود
            </h3>
            <nav className="d-flex flex-column gap-1" aria-label="فهرس الشروط">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="header-nav-link d-block py-2"
                  style={{ fontSize: '0.84rem' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="col-12 col-lg-9 d-flex flex-column gap-4">
          <article id="sec1" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              1. آلية تنفيذ وشحن الطلبات الفورية
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>شحن الألعاب المباشر:</strong> تتم معالجة شحن الألعاب (ببجي موبايل، فري فاير،
              كول أوف ديوتي، روبلوكس وغيرها) آلياً بمجرد إتمام السداد عن طريق الربط المباشر مع خوادم
              اللعبة عبر المعرف الرسمي (Player ID).
            </p>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>البطاقات والمفاتيح الرقمية:</strong> تظهر الأكواد والمفاتيح الرقمية (بطاقات قوقل
              بلاي، آبل، بلايستيشن، ويندوز، أوفيس) على شاشة إيصال الموقع فوراً بعد الدفع، ويتم حفظ نسخة
              منها في سجل طلباتك.
            </p>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>متوسط وقت التسليم:</strong> يستغرق الشحن في الحالات العادية من 30 إلى 60 ثانية،
              وفي حالات الصيانة لخوادم الشركات العالمية قد يمتد كحد أقصى إلى 15 دقيقة.
            </p>
          </article>

          <article id="sec2" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              2. وسائل الدفع المصرفية وأسعار الصرف
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              توفر منصة رصيد منظومة دفع متكاملة تلبي احتياجات العملاء في اليمن، السعودية، العراق، ودول الخليج:
            </p>

            <div className="table-responsive">
              <table className="raseed-table">
                <thead>
                  <tr>
                    <th>المنطقة والدولة</th>
                    <th>القنوات المعتمدة</th>
                    <th>العملة المقبولة</th>
                    <th>زمن التأكيد</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>الجمهورية اليمنية</strong></td>
                    <td>محافظ (جيب، ون كاش، فلوسك، جوالي)، بنك الكريمي، مصرف القطيبي</td>
                    <td>ريال يمني (YER) / دولار</td>
                    <td>فوري</td>
                  </tr>
                  <tr>
                    <td><strong>السعودية ودول الخليج</strong></td>
                    <td>مصرف الراجحي، بنك الإنماء، كروت سوا STC، كروت موبايلي</td>
                    <td>ريال سعودي (SAR)</td>
                    <td>فوري</td>
                  </tr>
                  <tr>
                    <td><strong>جمهورية العراق</strong></td>
                    <td>كروت وقسائم شحن آسيا سيل (Asiacell)</td>
                    <td>دينار عراقي (IQD)</td>
                    <td>فوري</td>
                  </tr>
                  <tr>
                    <td><strong>الدفع الدولي والعملات الرقمية</strong></td>
                    <td>Binance Pay (USDT) / المعاملات الدولية</td>
                    <td>دولار رقمي (USDT)</td>
                    <td>فوري</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-secondary mt-3 mb-0" style={{ fontSize: '0.86rem', lineHeight: 1.75 }}>
              • يتم تحديث أسعار الصرف بين الريال السعودي، الريال اليمني، الدينار العراقي، والدولار
              الأمريكي بانتظام وفق أحدث الأسعار المصرفية اليومية لضمان تسعيرة عادلة بدون عمولات خفية.
            </p>
          </article>

          <article id="sec3" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              3. سياسة الاسترجاع والتعويض الكامل
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>عدم وصول الشحن:</strong> إذا لم تصل الشحنة إلى حساب اللاعب أو لم يظهر الكود خلال
              15 دقيقة نتيجة عطل فني في خوادم اللعبة، يحق للعميل استرداد كامل المبلغ إلى محفظته أو
              حسابه فوراً وبدون أي شروط.
            </p>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>أكواد غير مفعلة:</strong> جميع الأكواد الرقمية مستخرجة مباشرة من الموزعين
              المعتمدين وتخضع لفحص الصلاحية قبل العرض. في حال مواجهة أي إشكالية في كود بطاقة يتم
              استبداله فورياً بكود جديد أو إرجاع المبلغ.
            </p>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>المعاملات المنفذة لمعرفات صحيحة:</strong> نظراً لأن شحن الألعاب يتم إرساله
              مباشرة لخوادم الشركات المطورة، فإن أي عملية شحنت لمعرف أدخله العميل بشكل صحيح ووصلت
              الحساب لا يمكن سحبها أو استرجاعها بعد تسليمها.
            </p>
          </article>

          <article id="sec4" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              4. التحقق من معرف اللاعب (Player ID)
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • توفر منصة «رصيد» ميزة «تحقق من المعرف» قبل الدفع، والتي تقوم بفحص وجود الحساب في اللعبة
              لمنع إدخال معرفات غير صحيحة.
            </p>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • يتحمل العميل مسؤولية التأكد من المعرف قبل الضغط على زر تأكيد الشحن. وإذا لاحظت خطأ في
              الرقم قبل التنفيذ يرجى مراسلة الدعم الفني فوراً.
            </p>
          </article>

          <article id="sec5" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              5. الخصوصية وسرية البيانات وأمان الحسابات
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • <strong>لا نطلب كلمات المرور:</strong> نحن لا نطلب إطلاقاً كلمة المرور لحساب لعبتك أو
              بريدك الشخصي أو بيانات بطاقتك البنكية السرية (CVV). جميع عمليات الشحن تتطلب المعرف العام (ID) فقط.
            </p>
            <p className="text-secondary mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              • يتم تشفير جميع الاتصالات والعمليات ببروتوكولات الأمان العالمية (SSL 256-bit)، ولا يتم
              مشاركة أي معلومات شخصية مع أطراف ثالثة.
            </p>
          </article>

          <article id="sec6" className="editorial-hero mb-0">
            <h3 className="fw-bold mb-3 text-brand-light" style={{ fontSize: '1.16rem' }}>
              6. قنوات الدعم والمساعدة المباشرة
            </h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              فريق الدعم الفني لمنصة رصيد متواجد للإجابة على استفساراتكم ومتابعة طلباتكم على مدار الساعة.
            </p>
            <div className="d-flex gap-2 flex-wrap pt-2">
              <a
                href={buildWhatsappUrl(whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brand px-4"
              >
                محادثة الدعم عبر واتساب
              </a>
              <Link to="/contact" className="btn btn-ghost px-4">
                صفحة اتصل بنا
              </Link>
            </div>
          </article>
        </div>
      </div>

      <div className="text-center mt-5">
        <Link to="/" className="btn btn-brand px-5">
          تصفح متجر رصيد الآن
        </Link>
      </div>
    </div>
  );
}
