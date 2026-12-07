import { type ReactNode, useState } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import { Link } from 'react-router-dom';
import { buildWhatsappUrl, cn } from '@/lib/utils';
import { useCurrencyStore } from '@/stores/useCurrencyStore';

type FaqCategory = 'all' | 'speed' | 'payment' | 'games' | 'cards' | 'guarantee';

const FAQ_TABS: Array<{ id: FaqCategory; label: string }> = [
  { id: 'all', label: 'جميع الأسئلة' },
  { id: 'speed', label: 'سرعة التسليم والتنفيذ' },
  { id: 'payment', label: 'وسائل الدفع والتحويل' },
  { id: 'games', label: 'شحن الألعاب والـ ID' },
  { id: 'cards', label: 'الأكواد والبطاقات الرقمية' },
  { id: 'guarantee', label: 'الضمان والاسترجاع' },
];

interface FaqItem {
  id: string;
  cat: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    cat: 'speed',
    question: 'كم يستغرق وصول الشحن إلى حسابي في اللعبة عبر منصة رصيد؟',
    answer: (
      <>
        تتم جميع عمليات الشحن عن طريق الربط المباشر مع خوادم الألعاب عبر واجهات برمجة التطبيقات
        (API). يصل الرصيد عادةً إلى حسابك في غضون <strong>30 إلى 60 ثانية</strong> فور إتمام الدفع.
      </>
    ),
  },
  {
    id: 'faq-2',
    cat: 'payment',
    question: 'ما هي وسائل الدفع والإيداع المدعومة في منصة رصيد؟',
    answer: (
      <div className="d-flex flex-column gap-1">
        <div>
          • <strong>في الجمهورية اليمنية:</strong> المحافظ الإلكترونية (جيب Jaib، ون كاش One Cash،
          فلوسك Floosak، جوالي Jawali) والحسابات المصرفية (مصرف الكريمي، مصرف القطيبي).
        </div>
        <div>
          • <strong>في المملكة العربية السعودية ودول الخليج:</strong> التحويل البنكي الفوري (مصرف
          الراجحي، بنك الإنماء) وكروت الشحن الفورية (كروت سوا STC، كروت موبايلي Mobily).
        </div>
        <div>
          • <strong>في جمهورية العراق:</strong> كروت وقسائم شحن آسيا سيل (Asiacell).
        </div>
        <div>
          • <strong>الدفع الدولي والعملات الرقمية:</strong> التحويل بدون عمولة عبر بايننس (Binance Pay / USDT).
        </div>
        <div>
          • <strong>رصيد المحفظة الإلكترونية:</strong> يمكنك شحن رصيدك الداخلي في منصة رصيد بأي وسيلة
          مما سبق والتسوق بضغطة زر واحدة.
        </div>
      </div>
    ),
  },
  {
    id: 'faq-3',
    cat: 'payment',
    question: 'كيف يتم احتساب أسعار الصرف في منصة رصيد؟',
    answer: (
      <>
        يتم تحديث أسعار الصرف بشكل آلي ولحظي بناءً على أسعار السوق المصرفية اليومية للريال السعودي،
        الريال اليمني، والدينار العراقي، دون فرض أي هوامش ربح خفية، مع وضوح السعر الإجمالي بالعملة
        المختارة قبل الضغط على زر الشحن.
      </>
    ),
  },
  {
    id: 'faq-4',
    cat: 'games',
    question: 'هل تطلب منصة رصيد كلمة مرور حسابي أو تسجيل الدخول إلى اللعبة؟',
    answer: (
      <>
        <strong>قطعاً لا.</strong> منصة رصيد لا تطلب إطلاقاً كلمة المرور أو رمز التحقق أو تسجيل الدخول
        إلى حسابك. كل ما نحتاجه هو معرف اللاعب العام (Player ID) فقط، ويصل الشحن لحسابك مباشرة
        بينما تبقى لعبتك قيد التشغيل بأمان تام.
      </>
    ),
  },
  {
    id: 'faq-5',
    cat: 'games',
    question: 'كيف أضمن عدم إدخال معرف لاعب (Player ID) خاطئ؟',
    answer: (
      <>
        يتضمن نموذج الشحن زر <strong>«تحقق من المعرف»</strong>، والذي يتصل بخوادم اللعبة للتأكد من
        وجود الحساب وعرض اسم اللاعب التقديري للتأكد منه قبل السداد. نوصي دائماً بنسخ المعرف ولصقه
        مباشرة من داخل بروفايل اللعبة.
      </>
    ),
  },
  {
    id: 'faq-6',
    cat: 'cards',
    question: 'أين أجد كود البطاقة الرقمية بعد الشراء؟',
    answer: (
      <>
        يظهر كود البطاقة أو مفتاح الترخيص فوراً في شاشة الإيصال الرقمي مع زر نسخ بنقرة واحدة، كما يتم
        إدراجه تلقائياً في سجل طلباتك داخل المنصة للرجوع إليه في أي وقت.
      </>
    ),
  },
  {
    id: 'faq-7',
    cat: 'guarantee',
    question: 'ما هو الضمان المالي في حال تعثر وصول الشحن؟',
    answer: (
      <>
        نلتزم بضمان استرجاع 100% للمبلغ المسدد. إذا واجهت خوادم اللعبة أي عطل حال دون وصول الرصيد
        خلال 15 دقيقة، يُعاد المبلغ بالكامل فوراً إلى محفظتك أو حسابك البنكي بناءً على رغبتك.
      </>
    ),
  },
  {
    id: 'faq-8',
    cat: 'speed',
    question: 'كيف أتتبع حالة طلبي بعد إتمام العملية؟',
    answer: (
      <>
        يمكنك الانتقال إلى صفحة{' '}
        <Link to="/track-order" className="fw-semibold">
          استعلام وتتبع الطلب
        </Link>{' '}
        وكتابة الرقم المرجعي للطلب (مثل: <code dir="ltr">#849201</code>) أو معرف اللاعب لمتابعة خطوات
        المعالجة والتسليم في الوقت الفعلي.
      </>
    ),
  },
  {
    id: 'faq-9',
    cat: 'payment',
    question: 'كيف تعمل طريقة شحن المحفظة والإيداع الفوري عبر منصة رصيد؟',
    answer: (
      <div className="d-flex flex-column gap-1">
        <div>1. تفتح نافذة «شحن المحفظة» وتحدد دولتك (اليمن، السعودية والخليج، العراق، باقي الدول عبر بايننس).</div>
        <div>2. تختار وسيلة الإيداع المناسبة، فيعرض لك النظام رقم الحساب أو الآيدي المعتمد مع زر نسخ سريع.</div>
        <div>3. بعد قيامك بالإيداع، تدخل المبلغ المودع ومعرّف العملية (رقم الحوالة، الإشعار، أو كود الكرت).</div>
        <div>4. فور الضغط على تأكيد، تتم مطابقة العملية ويُودع المبلغ مباشرة في رصيد محفظتك.</div>
      </div>
    ),
  },
];

export default function FAQPage() {
  const [activeCat, setActiveCat] = useState<FaqCategory>('all');
  const whatsapp = useCurrencyStore((s) => s.whatsapp);

  const visibleItems = FAQ_ITEMS.filter(
    (item) => activeCat === 'all' || item.cat === activeCat
  );

  return (
    <div className="row justify-content-center py-3">
      <div className="col-12 col-lg-9">
        <div className="text-center mb-4">
          <div className="hero-tag-strip mx-auto mb-2">
            <span className="hero-tag-text">مركز الإجابات المعتمد</span>
          </div>
          <h1 className="hero-heading">الأسئلة الأكثر شيوعاً حول الشحن في منصة &quot;رصيد&quot;</h1>
          <p className="text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '650px' }}>
            تعرّف على كافة تفاصيل الشحن السريع، وسائل الدفع في اليمن والسعودية والعراق ودول الخليج، وسياسة الضمان.
          </p>
        </div>

        <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap mb-4">
          {FAQ_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={cn('cat-pill', activeCat === tab.id && 'active')}
              onClick={() => setActiveCat(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Accordion defaultActiveKey="faq-1" className="mb-5 d-flex flex-column gap-2">
          {visibleItems.map((item) => (
            <Accordion.Item
              key={item.id}
              eventKey={item.id}
              style={{
                background: 'var(--surface)',
                borderColor: 'var(--border)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
              }}
            >
              <Accordion.Header>{item.question}</Accordion.Header>
              <Accordion.Body className="text-secondary" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
                {item.answer}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        <div className="editorial-hero text-center py-4 mb-0">
          <h3 className="fw-bold mb-2" style={{ fontSize: '1.15rem' }}>
            لم تجد إجابة لاستفسارك؟
          </h3>
          <p className="text-secondary mb-3" style={{ fontSize: '0.88rem' }}>
            فريق الدعم الفني لمنصة رصيد جاهز لمساعدتك عبر الواتساب على مدار الساعة.
          </p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <a
              href={buildWhatsappUrl(whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand px-4"
            >
              تواصل معنا عبر واتساب
            </a>
            <Link to="/contact" className="btn btn-ghost px-4">
              إرسال تذكرة دعم
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
