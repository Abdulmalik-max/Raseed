import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import { useForm } from 'react-hook-form';
import { buildWhatsappUrl } from '@/lib/utils';
import { SupportTicketSchema, type SupportTicketFormValues } from '@/schemas';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useUiStore } from '@/stores/useUiStore';

export default function ContactPage() {
  const whatsapp = useCurrencyStore((s) => s.whatsapp);
  const showToast = useUiStore((s) => s.showToast);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SupportTicketFormValues>({
    resolver: zodResolver(SupportTicketSchema),
    defaultValues: {
      name: '',
      phone: '',
      orderNum: '',
      subject: 'topup',
      message: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmitted(true);
    showToast('تم إرسال تذكرة الدعم بنجاح');
    reset();
  };

  return (
    <div className="row justify-content-center py-3">
      <div className="col-12 col-lg-9">
        <div className="text-center mb-4">
          <div className="hero-tag-strip mx-auto mb-2">
            <span className="hero-tag-text">خدمة العملاء على مدار الساعة</span>
          </div>
          <h1 className="hero-heading">مركز الدعم الفني لمنصة &quot;رصيد&quot;</h1>
          <p className="text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '620px' }}>
            فريق متخصص لمساعدتك في استفسارات الشحن، متابعة المعاملات المعلقة، وتأكيد الإيداعات في
            اليمن والسعودية والعراق ودول الخليج.
          </p>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="raseed-panel h-100 d-flex flex-column gap-2">
              <div
                className="d-flex align-items-center justify-content-center rounded-2 border font-monospace fw-bold text-brand-light"
                style={{ width: 42, height: 42, background: 'var(--surface-2)', borderColor: 'var(--border)' }}
              >
                WA
              </div>
              <strong style={{ fontSize: '0.92rem' }}>واتساب الدعم المباشر</strong>
              <p className="text-secondary mb-2" style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                محادثة فورية مع مسؤولي منصة رصيد لمتابعة حالة الشحن واستقبال إيصالات العمليات.
              </p>
              <a
                href={buildWhatsappUrl(whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brand btn-sm mt-auto"
              >
                فتح محادثة واتساب
              </a>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="raseed-panel h-100 d-flex flex-column gap-2">
              <div
                className="d-flex align-items-center justify-content-center rounded-2 border font-monospace fw-bold text-brand-light"
                style={{ width: 42, height: 42, background: 'var(--surface-2)', borderColor: 'var(--border)' }}
              >
                @
              </div>
              <strong style={{ fontSize: '0.92rem' }}>البريد الإلكتروني</strong>
              <p className="text-secondary mb-2" style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                لحسابات الموزعين الكبرى واستفسارات الشراكات والمراسلات الرسمية.
              </p>
              <a href="mailto:aabdulmalek81@gmail.com" className="btn btn-ghost btn-sm mt-auto" dir="ltr">
                aabdulmalek81@gmail.com
              </a>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="raseed-panel h-100 d-flex flex-column gap-2">
              <div
                className="d-flex align-items-center justify-content-center rounded-2 border font-monospace fw-bold text-brand-light"
                style={{ width: 42, height: 42, background: 'var(--surface-2)', borderColor: 'var(--border)' }}
              >
                24/7
              </div>
              <strong style={{ fontSize: '0.92rem' }}>أوقات العمل والتنفيذ</strong>
              <p className="text-secondary mb-2" style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                • السيرفرات الآلية: تعمل 24/7 طوال الأسبوع دون انقطاع.<br />
                • فريق المراجعة والمطابقة: متاح على مدار الساعة.
              </p>
              <span className="badge-new position-static mt-auto align-self-start py-1 px-2">
                النظام الآلي متصل الآن
              </span>
            </div>
          </div>
        </div>

        <div className="editorial-hero mb-4">
          <h2 className="fw-bold mb-3" style={{ fontSize: '1.15rem' }}>
            إرسال تذكرة دعم أو استفسار
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <label htmlFor="ticketName" className="form-label">
                  الاسم الكامل
                </label>
                <input
                  id="ticketName"
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="مثال: فهد القحطاني"
                  {...register('name')}
                />
                {errors.name && <div className="invalid-feedback">⚠ {errors.name.message}</div>}
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="ticketPhone" className="form-label">
                  رقم الهاتف أو الواتساب
                </label>
                <input
                  id="ticketPhone"
                  type="tel"
                  dir="ltr"
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  placeholder="05XXXXXXXX أو 7XXXXXXXX"
                  {...register('phone')}
                />
                {errors.phone && <div className="invalid-feedback">⚠ {errors.phone.message}</div>}
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="ticketOrderNum" className="form-label">
                  رقم الطلب المرجعي (اختياري)
                </label>
                <input
                  id="ticketOrderNum"
                  type="text"
                  dir="ltr"
                  className="form-control"
                  placeholder="مثال: #849201"
                  {...register('orderNum')}
                />
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="ticketSubject" className="form-label">
                  نوع الاستفسار
                </label>
                <select id="ticketSubject" className="form-select" {...register('subject')}>
                  <option value="topup">استفسار حول شحن لعبة / بطاقة</option>
                  <option value="deposit">تأكيد عملية إيداع أو حوالة بنكية</option>
                  <option value="delay">تأخر وصول رصيد أو كود</option>
                  <option value="other">استفسار عام أو اقتراح</option>
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="ticketMessage" className="form-label">
                  تفاصيل الرسالة
                </label>
                <textarea
                  id="ticketMessage"
                  rows={4}
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  style={{ minHeight: '110px', paddingTop: '0.65rem' }}
                  placeholder="اكتب تفاصيل طلبك أو رقم العملية هنا..."
                  {...register('message')}
                />
                {errors.message && (
                  <div className="invalid-feedback">⚠ {errors.message.message}</div>
                )}
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-brand px-4" disabled={isSubmitting}>
                  {isSubmitting ? 'جاري الإرسال...' : 'إرسال التذكرة'}
                </button>
              </div>
            </div>
          </form>

          {submitted && (
            <Alert variant="success" className="mt-3 mb-0" role="status" aria-live="polite">
              تم استلام رسالتك بنجاح! سيقوم فريق الدعم بمراجعتها والتواصل معك عبر الواتساب في أقرب وقت.
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
