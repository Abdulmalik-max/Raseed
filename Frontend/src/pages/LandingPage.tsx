import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  Gamepad2,
  Lock,
  type LucideIcon,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Tv,
  UserPlus,
  Wallet,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LightBeamButton } from '@/components/ui/LightBeamButton';
import { TypingHeadline } from '@/components/ui/TypingHeadline';
import { getUsdToSarRate } from '@/data/exchange-rates';
import { PAYMENT_SHOWCASE_REGIONS } from '@/data/payment-methods';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCurrencyStore } from '@/stores/useCurrencyStore';

const HERO_PREVIEW_ITEMS = [
  {
    name: 'PUBG Mobile',
    subtitle: 'شدات ببجي — شحن بالمعرّف',
    badge: 'تسليم فوري',
    image: '/images/games/pubg.png',
  },
  {
    name: 'Free Fire',
    subtitle: 'جواهر فري فاير + بونص',
    badge: 'آلي 24/7',
    image: '/images/games/freefire.png',
  },
  {
    name: 'Google Play',
    subtitle: 'بطاقات جوجل بلاي الأصلية',
    badge: 'أكواد فورية',
    image: '/images/cards/google-play.png',
  },
  {
    name: 'ChatGPT Plus',
    subtitle: 'اشتراكات الذكاء الاصطناعي',
    badge: 'تفعيل مضمون',
    image: '/images/services/chatgpt.png',
  },
];

const INTEGRATED_ECOSYSTEMS = [
  { name: 'PUBG Mobile', image: '/images/games/pubg.png' },
  { name: 'PlayStation', image: '/images/cards/PlayStation.png' },
  { name: 'Google Play', image: '/images/cards/google-play.png' },
  { name: 'ChatGPT Plus', image: '/images/services/chatgpt.png' },
  { name: 'Binance Pay', image: '/images/payment/binance.png' },
];

const FEATURE_CARDS: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  bentoClass: string;
  tone: 'red' | 'blue' | 'amber' | 'purple';
  exploreLabel?: string;
}> = [
  {
    icon: Zap,
    title: 'تنفيذ آلي خلال أقل من 60 ثانية',
    description:
      'ربط مباشر مع مزودي الألعاب والبطاقات لتسليم الشدات والأكواد تلقائياً دون انتظار أو تدخل يدوي، مع تحقق فوري من معرّف اللاعب وإصدار إيصال رقمي لحظي.',
    bentoClass: 'noir-bento-main',
    tone: 'red',
    exploreLabel: 'استكشف التنفيذ الفوري',
  },
  {
    icon: Wallet,
    title: 'محفظة إلكترونية برسوم إيداع 0%',
    description:
      'أودع رصيدك عبر المحافظ والبنوك المحلية بعملتك، واستفد من الدفع الفوري بضغطة زر في أي وقت.',
    bentoClass: 'noir-bento-wide',
    tone: 'blue',
  },
  {
    icon: ShieldCheck,
    title: 'حساب محمي وسجل متكامل',
    description:
      'حفظ معرّفات اللاعبين، أرشيف الفواتير، وضمان استرجاع 100%.',
    bentoClass: 'noir-bento-card',
    tone: 'amber',
  },
  {
    icon: Store,
    title: 'بوابة للتجار والموزعين',
    description:
      'خصومات جملة تلقائية وتنفيذ دفعات متعددة في طلب واحد.',
    bentoClass: 'noir-bento-card',
    tone: 'purple',
  },
];

const CATEGORY_PREVIEWS: Array<{
  title: string;
  count: string;
  icon: LucideIcon;
  description: string;
  items: Array<{ name: string; image: string }>;
}> = [
  {
    title: 'الألعاب القتالية والترفيهية',
    count: '38+ لعبة',
    icon: Gamepad2,
    description: 'شحن مباشر بالمعرف (ID) لشدات ببجي، جواهر فري فاير، كود موبايل، روبلوكس ويلا لودو.',
    items: [
      { name: 'PUBG Mobile', image: '/images/games/pubg.png' },
      { name: 'Free Fire', image: '/images/games/freefire.png' },
      { name: 'COD Mobile', image: '/images/games/call-of-duty.png' },
    ],
  },
  {
    title: 'البطاقات الرقمية العالمية',
    count: 'بطاقات أصلية',
    icon: CreditCard,
    description: 'أكواد فورية وموثوقة لمتاجر جوجل بلاي، أبل، بلايستيشن، إكس بوكس، وريزر جولد.',
    items: [
      { name: 'Google Play', image: '/images/cards/google-play.png' },
      { name: 'PlayStation', image: '/images/cards/PlayStation.png' },
      { name: 'Apple Card', image: '/images/cards/Applecard.png' },
    ],
  },
  {
    title: 'الذكاء الاصطناعي والخدمات',
    count: 'تفعيل رسمي',
    icon: Sparkles,
    description: 'اشتراكات ChatGPT Plus وGemini ونجوم تيليجرام وتطبيقات التواصل والإنتاجية.',
    items: [
      { name: 'ChatGPT', image: '/images/services/chatgpt.png' },
      { name: 'Gemini', image: '/images/services/gemini.png' },
      { name: 'Telegram Stars', image: '/images/services/TelegramStars.png' },
    ],
  },
  {
    title: 'منصات البث والمحادثة',
    count: 'اشتراكات متنوعة',
    icon: Tv,
    description: 'شحن عملات تيك توك وبيجو لايف بالإضافة إلى اشتراكات شاهد VIP ونتفليكس وسبوتيفاي.',
    items: [
      { name: 'Shahid VIP', image: '/images/entertainment/shahid-vip.png' },
      { name: 'Netflix', image: '/images/entertainment/Netflix.png' },
      { name: 'TikTok Coins', image: '/images/chat/tiktok-coins.png' },
    ],
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'أنشئ حسابك أو سجّل الدخول',
    description: 'سجّل حساباً شخصياً أو حساب تاجر خلال ثوانٍ لتفعيل محفظتك والوصول إلى كتالوج الأسعار.',
  },
  {
    step: '02',
    title: 'اشحن المحفظة بوسيلتك المحلية',
    description: 'اختر وسيلة الإيداع المناسبة في اليمن أو السعودية أو العراق أو Binance بدون عمولة.',
  },
  {
    step: '03',
    title: 'اشحن لعبتك واستلم فوراً',
    description: 'حدد الباقة وأدخل معرّف اللاعب ليتم التنفيذ آلياً وإصدار إيصال فوري في لوحة التحكم.',
  },
];

export default function LandingPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const rates = useCurrencyStore((s) => s.rates);

  const usdToSar = getUsdToSarRate(rates);
  const usdToYer = Math.round(usdToSar * (rates.YER || 140));

  return (
    <div className="landing-page">
      {/* 1. Red Noir Hero Section */}
      <section className="landing-hero noir-animate-fade-up">
        <div className="landing-hero-grid">
          <div className="landing-hero-copy">
            <div className="noir-eyebrow-pill">
              <span className="noir-ping-wrap" aria-hidden="true">
                <span className="noir-ping-ring" />
                <span className="noir-ping-dot" />
              </span>
              <span>منصة رصيد المعتمدة • اليمن والسعودية والعراق ودول الخليج</span>
              <ArrowLeft size={12} className="noir-eyebrow-arrow" aria-hidden="true" />
            </div>

            <TypingHeadline
              primaryText="بوابتك الموثوقة لشحن الألعاب والبطاقات الرقمية"
              accentText="بأسرع تنفيذ وأدق سعر صرف"
              charDelayMs={100}
              className="landing-hero-title"
            />

            <p className="landing-hero-subtitle">
              انضم إلى منصة <strong>رصيد (RASEED)</strong> للاستفادة من شحن آلي لأكثر من 72 لعبة وبطاقة
              رقمية، محفظة إلكترونية برسوم 0%، وتغطية محلية شاملة للمحافظ والبنوك في منطقتك.
            </p>

            <div className="landing-cta-group">
              {isAuthenticated ? (
                <Link to="/home" className="shiny-cta">
                  <span className="shiny-cta-content">
                    <span>الدخول إلى المتجر</span>
                    <ArrowLeft size={17} className="shiny-cta-arrow" aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <>
                  <Link to="/accounts/signup" className="shiny-cta">
                    <span className="shiny-cta-content">
                      <UserPlus size={17} aria-hidden="true" />
                      <span>إنشاء حساب مجاني</span>
                      <ArrowLeft size={16} className="shiny-cta-arrow" aria-hidden="true" />
                    </span>
                  </Link>
                  <LightBeamButton to="/accounts/login">
                    <Lock size={16} aria-hidden="true" />
                    <span>تسجيل الدخول</span>
                  </LightBeamButton>
                </>
              )}
            </div>

            <div className="landing-proof-row">
              <span>
                <CheckCircle2 size={15} className="text-brand-light" aria-hidden="true" />
                تسليم آلي خلال &lt; 60 ثانية
              </span>
              <span>
                <CheckCircle2 size={15} className="text-brand-light" aria-hidden="true" />
                12 بوابة إيداع محلية
              </span>
              <span>
                <CheckCircle2 size={15} className="text-brand-light" aria-hidden="true" />
                ضمان استرجاع كامل 100%
              </span>
              <button
                type="button"
                className="noir-tubes-hint-btn"
                onClick={() => window.dispatchEvent(new CustomEvent('raseed:randomize-tubes'))}
                title="تغيير ألوان الإضاءة ثلاثية الأبعاد"
              >
                <MousePointer2 size={13} aria-hidden="true" />
                <span>خلفية 3D تفاعلية • انقر لتغيير الألوان</span>
              </button>
            </div>
          </div>

          <aside className="landing-preview-card" aria-label="معاينة خدمات منصة رصيد">
            <div className="landing-preview-header">
              <div className="d-flex align-items-center gap-2">
                <span className="landing-lock-pill">
                  <Lock size={12} aria-hidden="true" />
                  <span>بوابة الأعضاء</span>
                </span>
                <span className="small fw-semibold text-secondary">معاينة المتجر المباشر</span>
              </div>
              <span className="landing-live-badge" dir="ltr">
                LIVE FX
              </span>
            </div>

            <div className="landing-fx-strip">
              <div>
                <span className="d-block text-muted" style={{ fontSize: '0.7rem' }}>
                  سعر الصرف المعتمد
                </span>
                <strong dir="ltr" className="font-monospace" style={{ fontSize: '0.9rem' }}>
                  1 USD = {usdToSar.toFixed(2)} SAR
                </strong>
              </div>
              <div className="text-end">
                <span className="d-block text-muted" style={{ fontSize: '0.7rem' }}>
                  المكافئ باليمني
                </span>
                <strong dir="ltr" className="font-monospace text-accent-light" style={{ fontSize: '0.9rem' }}>
                  {usdToYer} YER
                </strong>
              </div>
            </div>

            <div className="landing-preview-list">
              {HERO_PREVIEW_ITEMS.map((item) => (
                <div key={item.name} className="landing-preview-item">
                  <div className="d-flex align-items-center gap-2 min-w-0">
                    <img src={item.image} alt={item.name} className="landing-preview-thumb" />
                    <div className="min-w-0">
                      <strong className="d-block text-truncate" style={{ fontSize: '0.84rem' }}>
                        {item.name}
                      </strong>
                      <span className="d-block text-muted text-truncate" style={{ fontSize: '0.72rem' }}>
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="landing-item-badge">{item.badge}</span>
                </div>
              ))}
            </div>

            <div className="landing-preview-footer">
              <div className="d-flex align-items-center gap-2 text-secondary" style={{ fontSize: '0.78rem' }}>
                <Clock size={14} className="text-brand-light flex-shrink-0" aria-hidden="true" />
                <span>سجّل الدخول لعرض الباقات والأسعار وإتمام الشحن الفوري</span>
              </div>
              <Link
                to={isAuthenticated ? '/home' : '/accounts/login'}
                className="btn btn-brand btn-sm w-100 mt-2"
              >
                {isAuthenticated ? 'فتح المتجر الآن' : 'تسجيل الدخول لفتح المتجر'}
              </Link>
            </div>
          </aside>
        </div>

        {/* Integrated Platforms Strip */}
        <div className="noir-logo-strip">
          <span className="noir-logo-strip-label">متكامل مع أبرز المنصات:</span>
          <div className="noir-logo-strip-items">
            {INTEGRATED_ECOSYSTEMS.map((eco) => (
              <div key={eco.name} className="noir-logo-chip">
                <img src={eco.image} alt={eco.name} loading="lazy" />
                <span>{eco.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. KPI Metrics Bar */}
      <section className="landing-kpi-grid" aria-label="أرقام منصة رصيد">
        <div className="landing-kpi-card">
          <span className="landing-kpi-num text-brand-light" dir="ltr">
            72+
          </span>
          <span className="landing-kpi-label">لعبة وبطاقة رقمية معتمدة</span>
        </div>
        <div className="landing-kpi-card">
          <span className="landing-kpi-num" dir="ltr">
            &lt; 60 ث
          </span>
          <span className="landing-kpi-label">متوسط زمن التنفيذ الآلي</span>
        </div>
        <div className="landing-kpi-card">
          <span className="landing-kpi-num text-accent-light" dir="ltr">
            12
          </span>
          <span className="landing-kpi-label">بوابة دفع وإيداع محلية</span>
        </div>
        <div className="landing-kpi-card">
          <span className="landing-kpi-num text-brand-light" dir="ltr">
            0%
          </span>
          <span className="landing-kpi-label">عمولة إضافية على إيداع المحفظة</span>
        </div>
      </section>

      {/* 3. Red Noir Features Bento Grid */}
      <section id="features" className="landing-section">
        <div className="landing-section-head text-center mx-auto">
          <span className="landing-section-kicker">لماذا منصة رصيد؟</span>
          <h2 className="landing-section-title">
            نظام الشحن المتكامل <br />
            <span className="text-brand-light">للاعبين والتجار في المنطقة</span>
          </h2>
          <p className="landing-section-desc">
            تجمع منصة رصيد بين سرعة الشحن الآلي ومرونة وسائل الدفع المحلية في اليمن والسعودية والعراق
            ودول الخليج ضمن حساب واحد محمي بالكامل.
          </p>
        </div>

        <div className="noir-bento-grid">
          {FEATURE_CARDS.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`noir-bento-item ${feat.bentoClass} tone-${feat.tone}`}
              >
                <div className="noir-bento-inner">
                  <div className={`noir-bento-icon tone-${feat.tone}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="noir-bento-title">{feat.title}</h3>
                  <p className="noir-bento-desc">{feat.description}</p>
                  {feat.exploreLabel && (
                    <div className="noir-bento-reveal">
                      <span className="font-monospace">{feat.exploreLabel}</span>
                      <ArrowLeft size={14} aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="noir-bento-glow" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Protected Catalog Preview */}
      <section id="catalog-preview" className="landing-section">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="landing-section-kicker">معاينة الكتالوج</span>
            <h2 className="landing-section-title mb-1">أقسام المتجر المتاحة للأعضاء</h2>
            <p className="text-secondary mb-0" style={{ fontSize: '0.86rem' }}>
              يتطلب تصفح جميع الباقات، عرض الأسعار المباشرة، والشحن الفوري تسجيل الدخول إلى حسابك.
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/home' : '/accounts/login'}
            className="btn btn-ghost btn-sm flex-shrink-0"
          >
            <Lock size={14} aria-hidden="true" />
            <span>{isAuthenticated ? 'عرض المتجر الكامل' : 'دخول لعرض الأسعار'}</span>
          </Link>
        </div>

        <div className="row g-3">
          {CATEGORY_PREVIEWS.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.title} className="col-12 col-md-6">
                <div className="landing-category-card h-100">
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span className="landing-icon-box sm">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <h3 className="fw-bold mb-0" style={{ fontSize: '0.98rem' }}>
                        {cat.title}
                      </h3>
                    </div>
                    <span className="landing-item-badge">{cat.count}</span>
                  </div>

                  <p className="text-secondary mb-3" style={{ fontSize: '0.83rem', lineHeight: 1.7 }}>
                    {cat.description}
                  </p>

                  <div
                    className="d-flex align-items-center justify-content-between gap-2 flex-wrap mt-auto pt-2 border-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      {cat.items.map((prod) => (
                        <span key={prod.name} className="pcs-logo-item">
                          <img src={prod.image} alt={prod.name} loading="lazy" />
                          <span>{prod.name}</span>
                        </span>
                      ))}
                    </div>
                    <Link
                      to={isAuthenticated ? '/home' : '/accounts/login'}
                      className="small fw-bold text-brand-light"
                    >
                      {isAuthenticated ? 'تصفح القسم ←' : 'سجّل الدخول ←'}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Crimson Noir Highlight Banner */}
      <section className="noir-crimson-banner" aria-label="ضمان وثقة منصة رصيد">
        <div className="noir-crimson-stars" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} size={20} fill="currentColor" strokeWidth={1.5} />
          ))}
        </div>
        <h3 className="noir-crimson-quote">
          &ldquo;منصة رصيد غيّرت تجربة الشحن الرقمي بالكامل — ما كان يستغرق ساعات من التحويل والانتظار
          أصبح يتم آلياً في ثوانٍ معدودة.&rdquo;
        </h3>
        <div className="noir-crimson-meta">
          <span className="noir-crimson-avatar" aria-hidden="true">
            <ShieldCheck size={20} />
          </span>
          <div className="text-start">
            <div className="fw-bold" style={{ fontSize: '0.96rem' }}>
              ضمان رصيد الفوري 100%
            </div>
            <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>
              تنفيذ آلي على مدار الساعة • استرداد فوري عند تعثر الطلب
            </div>
          </div>
        </div>
      </section>

      {/* 6. Supported Payment Gateways */}
      <section id="payments" className="landing-section">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-2 mb-3">
          <div>
            <span className="landing-section-kicker">التغطية المالية</span>
            <h2 className="landing-section-title mb-1">
              وسائل دفع محلية في اليمن والسعودية والعراق ودول الخليج
            </h2>
            <p className="text-secondary mb-0" style={{ fontSize: '0.85rem' }}>
              بوابات إيداع وشحن مؤتمتة بدون رسوم إضافية متاحة فور تسجيل الدخول.
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/wallet' : '/accounts/signup'}
            className="btn btn-brand btn-sm flex-shrink-0"
          >
            {isAuthenticated ? 'فتح كشف المحفظة' : 'أنشئ حساباً للشحن'}
          </Link>
        </div>

        <div className="pcs-cards-grid">
          {PAYMENT_SHOWCASE_REGIONS.map((region) => (
            <Link
              key={region.id}
              to={isAuthenticated ? '/home?open=wallet' : '/accounts/login'}
              className="pcs-region-card text-decoration-none"
            >
              <div className="d-flex align-items-center gap-2">
                <span style={{ fontSize: '1.3rem', lineHeight: 1 }} aria-hidden="true">
                  {region.flag}
                </span>
                <div>
                  <strong
                    className="d-block text-primary-ink"
                    style={{ fontSize: '0.88rem', fontFamily: 'var(--font-display)' }}
                  >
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
            </Link>
          ))}
        </div>
      </section>

      {/* 7. How It Works */}
      <section id="how-it-works" className="landing-section">
        <div className="landing-section-head">
          <span className="landing-section-kicker">آلية العمل</span>
          <h2 className="landing-section-title">ابدأ الشحن في 3 خطوات بسيطة</h2>
        </div>

        <div className="row g-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="col-12 col-md-4">
              <div className="raseed-panel h-100 d-flex flex-column gap-2">
                <span className="font-monospace fw-bold text-brand-light fs-4" dir="ltr">
                  {item.step}
                </span>
                <h3 className="fw-bold mb-0" style={{ fontSize: '0.96rem' }}>
                  {item.title}
                </h3>
                <p className="text-secondary mb-0" style={{ fontSize: '0.84rem', lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Final Conversion Banner */}
      <section className="landing-final-cta text-center">
        <div className="mx-auto" style={{ maxWidth: '680px' }}>
          <h2 className="landing-final-title">
            جاهز <span className="text-brand-light">للشحن الفوري؟</span>
          </h2>
          <p className="text-secondary mb-4" style={{ fontSize: '0.95rem', lineHeight: 1.75 }}>
            أنشئ حسابك المجاني الآن أو سجّل الدخول لفتح متجر رصيد، شحن الألعاب والبطاقات، متابعة
            الطلبات، وإدارة محفظتك بأمان كامل.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap align-items-center">
            {isAuthenticated ? (
              <Link to="/home" className="shiny-cta">
                <span className="shiny-cta-content">
                  <span>الذهاب إلى المتجر</span>
                  <ArrowLeft size={16} className="shiny-cta-arrow" aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <>
                <Link to="/accounts/signup" className="shiny-cta">
                  <span className="shiny-cta-content">
                    <span>إنشاء حساب جديد</span>
                    <ArrowLeft size={16} className="shiny-cta-arrow" aria-hidden="true" />
                  </span>
                </Link>
                <LightBeamButton to="/accounts/login">
                  <Lock size={15} aria-hidden="true" />
                  <span>تسجيل الدخول</span>
                </LightBeamButton>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
