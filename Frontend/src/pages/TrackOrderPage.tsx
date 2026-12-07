import { SearchX } from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { buildWhatsappUrl } from '@/lib/utils';
import type { OrderStatus } from '@/schemas';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';

export default function TrackOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const orders = useOrderStore((s) => s.orders);
  const orderStatuses = useOrderStore((s) => s.orderStatuses);
  const findOrderByQuery = useOrderStore((s) => s.findOrderByQuery);
  const whatsapp = useCurrencyStore((s) => s.whatsapp);

  const paramOrder = searchParams.get('order') || '';
  const [query, setQuery] = useState(() => paramOrder);
  const [submittedQuery, setSubmittedQuery] = useState(() => paramOrder);

  const effectiveQuery = (submittedQuery || paramOrder).trim();

  const lookupResult = useMemo(() => {
    if (!effectiveQuery) return null;
    const foundOrder = findOrderByQuery(effectiveQuery);
    return {
      found: Boolean(foundOrder),
      order: foundOrder || undefined,
      searchedQuery: effectiveQuery,
    };
  }, [effectiveQuery, findOrderByQuery]);

  const runLookup = (target?: string) => {
    const q = (target ?? query).trim();
    if (!q) return;
    setQuery(q);
    setSubmittedQuery(q);
    setSearchParams({ order: q }, { replace: true });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runLookup(query);
  };

  const recentOrders = orders.slice(0, 4);
  const waMsg = lookupResult
    ? `مرحباً منصة رصيد، أستعلم عن حالة طلبي: ${lookupResult.searchedQuery}`
    : '';

  const statusLabels: Record<OrderStatus, string> = {
    completed: 'مكتمل وتم الشحن',
    pending: 'قيد المراجعة',
    rejected: 'مرفوض',
  };

  const activeStatus: OrderStatus = lookupResult?.order
    ? orderStatuses[lookupResult.order.orderNum] || lookupResult.order.status || 'completed'
    : 'completed';

  return (
    <div className="row justify-content-center py-3">
      <div className="col-12 col-lg-8">
        <div className="text-center mb-4">
          <h1 className="hero-heading">استعلام وتتبع حالة الطلب</h1>
          <p className="text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '560px' }}>
            أدخل الرقم المرجعي للطلب (مثل <code dir="ltr">#583921</code>) أو معرف اللاعب المسجل لمعرفة حالة الشحن.
          </p>
        </div>

        <div className="editorial-hero mb-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="trackOrderInput" className="form-label mb-2">
                رقم الطلب (#XXXXXX) أو معرف اللاعب:
              </label>
              <div className="d-flex gap-2 flex-column flex-sm-row">
                <input
                  id="trackOrderInput"
                  type="text"
                  dir="ltr"
                  className="form-control flex-grow-1"
                  placeholder="مثال: #849201 أو 519284012"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-brand px-4">
                  استعلام
                </button>
              </div>
            </div>

            {recentOrders.length > 0 && (
              <div className="mt-3 pt-3 border-top" style={{ borderColor: 'var(--border)' }}>
                <span className="d-block text-muted fw-semibold mb-2" style={{ fontSize: '0.78rem' }}>
                  طلباتك الأخيرة على هذا الجهاز:
                </span>
                <div className="d-flex gap-2 flex-wrap">
                  {recentOrders.map((o) => (
                    <button
                      key={`${o.orderNum}-${o.createdAt || o.date}`}
                      type="button"
                      className="hero-quick-tag-btn"
                      onClick={() => runLookup(o.orderNum)}
                    >
                      {o.orderNum} ({o.appName})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div
              className="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-3 pt-3 border-top text-muted"
              style={{ fontSize: '0.8rem', borderColor: 'var(--border)' }}
            >
              <span>يتم تنفيذ معظم عمليات الشحن آلياً خلال أقل من 60 ثانية.</span>
              <a
                href={buildWhatsappUrl(whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-light fw-semibold"
              >
                الدعم المباشر عبر واتساب
              </a>
            </div>
          </form>
        </div>

        {lookupResult && !lookupResult.found && (
          <EmptyState
            className="my-4"
            icon={<SearchX size={28} />}
            title="لم يتم العثور على طلب مطابق"
            description="تأكد من كتابة رقم الطلب أو معرف اللاعب بشكل صحيح. إذا أتممت الطلب من جهاز آخر، يمكنك الاستفسار مباشرة عبر واتساب."
            action={
              <a
                href={buildWhatsappUrl(whatsapp, waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brand btn-sm"
              >
                التواصل مع الدعم الفني
              </a>
            }
          />
        )}

        {lookupResult?.found && lookupResult.order && (
          <div className="raseed-panel mb-4" aria-live="polite">
            <div
              className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom"
              style={{ borderColor: 'var(--border)' }}
            >
              <h2 className="mb-0 fw-bold" style={{ fontSize: '1.05rem' }}>
                بيانات وحالة العملية
              </h2>
              <span className="badge-new position-static py-1 px-2">
                {statusLabels[activeStatus] || 'مكتمل وتم الشحن'}
              </span>
            </div>

            <div className="track-stepper">
              <div className="track-stepper-line-active" />
              {['استلام الطلب', 'التحقق من المعرف', 'معالجة الشحن', 'تم التسليم'].map((title, idx) => (
                <div key={title} className="track-step-node completed">
                  <div className="track-step-circle">{idx + 1}</div>
                  <span className="small fw-semibold">{title}</span>
                </div>
              ))}
            </div>

            <div className="receipt-rows mb-3">
              <div>
                <span className="k">رقم الطلب:</span>
                <span className="v text-accent-light font-monospace" dir="ltr">
                  {lookupResult.order.orderNum}
                </span>
              </div>
              <div>
                <span className="k">الخدمة / اللعبة:</span>
                <span className="v">{lookupResult.order.appName}</span>
              </div>
              <div>
                <span className="k">الباقة:</span>
                <span className="v">{lookupResult.order.pkgName}</span>
              </div>
              <div>
                <span className="k">المعرف:</span>
                <span className="v font-monospace" dir="ltr">
                  {lookupResult.order.playerId}
                </span>
              </div>
              <div>
                <span className="k">التاريخ والوقت:</span>
                <span className="v">{lookupResult.order.date || 'اليوم'}</span>
              </div>
              <div>
                <span className="k">طريقة الدفع:</span>
                <span className="v">{lookupResult.order.payMethod}</span>
              </div>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              <a
                href={buildWhatsappUrl(whatsapp, waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brand flex-fill"
              >
                مراسلة الدعم الفني
              </a>
              <Link to="/" className="btn btn-ghost flex-fill">
                شحن خدمة أخرى
              </Link>
            </div>
          </div>
        )}

        <div className="mt-5">
          <h3 className="mb-3 fw-bold" style={{ fontSize: '1.05rem' }}>
            أسئلة شائعة حول تسليم الطلبات
          </h3>
          <div className="d-flex flex-column gap-3">
            <div className="raseed-panel">
              <strong className="d-block mb-1" style={{ fontSize: '0.9rem' }}>
                كم تستغرق مدة شحن الألعاب بعد الدفع؟
              </strong>
              <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem' }}>
                تتم عمليات الشحن آلياً وتصل إلى الحساب خلال 30 إلى 60 ثانية بعد تأكيد الدفع.
              </p>
            </div>
            <div className="raseed-panel">
              <strong className="d-block mb-1" style={{ fontSize: '0.9rem' }}>
                كيف أستلم الأكواد والبطاقات الرقمية؟
              </strong>
              <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem' }}>
                تظهر الأكواد فوراً على شاشة الإيصال الرقمي مع زر النسخ، ويمكن إرسال نسخة منها عبر واتساب.
              </p>
            </div>
            <div className="raseed-panel">
              <strong className="d-block mb-1" style={{ fontSize: '0.9rem' }}>
                ماذا لو أدخلت معرفاً خاطئاً؟
              </strong>
              <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem' }}>
                إذا كان المعرف غير موجود، تتوقف المعالجة آلياً لتتمكن من تصحيحه بالتواصل مع الدعم الفني.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
