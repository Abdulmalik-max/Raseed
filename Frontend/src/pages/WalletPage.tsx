import { useMemo, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { CURRENCY_OPTIONS } from '@/data/exchange-rates';
import { useCurrency } from '@/hooks/useCurrency';
import type { DisplayCurrency, WalletLedgerEntry } from '@/schemas';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

function parseNumericSar(displayStr: string): number {
  const m = String(displayStr || '').replace(/,/g, '').match(/[\d.]+/);
  return m ? Number(m[0]) : 0;
}

export default function WalletPage() {
  const { currency, setCurrency, fmt } = useCurrency();
  const balance = useWalletStore((s) => s.balance);
  const ledger = useWalletStore((s) => s.ledger);
  const orders = useOrderStore((s) => s.orders);
  const openModal = useUiStore((s) => s.openModal);

  const [purchaseSearch, setPurchaseSearch] = useState('');

  const entries = useMemo(() => {
    const seen = new Set(ledger.map((e) => e.orderNum));
    const fallback: WalletLedgerEntry[] = [];

    orders.forEach((o) => {
      if (seen.has(o.orderNum)) return;
      const isDep =
        String(o.orderNum || '').startsWith('#DEP') || String(o.appName || '').includes('شحن محفظة');
      const isWalletPay =
        String(o.payMethod || '').includes('المحفظة') ||
        String(o.payMethod || '').includes('بوابة التجار');
      if (!isDep && !isWalletPay) return;

      const localMatch = String(o.amountDisplay || '').match(/\(([^)]+)\)/);
      fallback.push({
        type: isDep ? 'in' : 'out',
        orderNum: o.orderNum,
        method: isDep ? o.pkgName : o.payMethod,
        details: isDep ? o.pkgName : `${o.appName} — ${o.pkgName}`,
        target: o.playerId || '—',
        localAmount: localMatch ? localMatch[1] : o.amountDisplay || '—',
        sarAmount: o.amountSAR || parseNumericSar(o.amountDisplay),
        balanceAfter: null,
        date: o.date || '—',
      });
    });

    return [...ledger, ...fallback];
  }, [ledger, orders]);

  const deposits = useMemo(() => entries.filter((e) => e.type === 'in'), [entries]);
  const purchases = useMemo(() => entries.filter((e) => e.type === 'out'), [entries]);

  const filteredPurchases = useMemo(() => {
    const q = purchaseSearch.trim().toLowerCase();
    if (!q) return purchases;
    return purchases.filter((e) => `${e.orderNum} ${e.details} ${e.target}`.toLowerCase().includes(q));
  }, [purchases, purchaseSearch]);

  const totalIn = deposits.reduce((s, e) => s + (Number(e.sarAmount) || 0), 0);
  const totalOut = purchases.reduce((s, e) => s + (Number(e.sarAmount) || 0), 0);

  return (
    <div className="py-2">
      <div
        className="d-flex align-items-center justify-content-between flex-wrap gap-3 pb-3 mb-4 border-bottom"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <h1 className="mb-1" style={{ fontSize: '1.45rem' }}>
            كشف حساب المحفظة
          </h1>
          <p className="text-secondary mb-0" style={{ fontSize: '0.86rem' }}>
            متابعة تفصيلية للإيداعات الواردة والمشتريات الصادرة من رصيدك.
          </p>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <select
            className="form-select form-select-sm header-currency"
            aria-label="العملة"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <Link to="/accounts/dashboard" className="btn btn-ghost btn-sm">
            حسابي
          </Link>
          <button type="button" className="btn btn-brand btn-sm px-3" onClick={() => openModal('wallet')}>
            + شحن المحفظة الآن
          </button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">الرصيد المتاح حالياً</span>
            <span dir="ltr" className="font-monospace fw-bold text-brand-light fs-4">
              {fmt(balance)}
            </span>
            <span className="text-secondary small">جاهز للشحن الفوري بدون رسوم</span>
          </div>
        </div>

        <div className="col-6 col-md-4">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">إجمالي الإيداعات الواردة</span>
            <span dir="ltr" className="font-monospace fw-bold text-brand-light fs-4">
              +{fmt(totalIn)}
            </span>
            <span className="text-secondary small">{deposits.length} عملية إيداع</span>
          </div>
        </div>

        <div className="col-6 col-md-4">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">إجمالي المشتريات بالرصيد</span>
            <span dir="ltr" className="font-monospace fw-bold text-accent-light fs-4">
              -{fmt(totalOut)}
            </span>
            <span className="text-secondary small">{purchases.length} عملية شراء</span>
          </div>
        </div>
      </div>

      <Tabs defaultActiveKey="deposits" className="raseed-tabs">
        <Tab eventKey="deposits" title={`الإيداعات الواردة (${deposits.length})`}>
          <div className="raseed-panel">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
              <h2 className="mb-0" style={{ fontSize: '1.02rem' }}>
                سجل الإيداعات الواردة
              </h2>
              <button type="button" className="btn btn-brand btn-sm" onClick={() => openModal('wallet')}>
                + إيداع جديد (3 خطوات)
              </button>
            </div>

            {deposits.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد عمليات إيداع بعد"
                description="اشحن محفظتك عبر المحافظ اليمنية أو البنوك أو كروت الشحن أو بايننس بدون رسوم."
                action={
                  <button type="button" className="btn btn-brand btn-sm" onClick={() => openModal('wallet')}>
                    بدء شحن المحفظة
                  </button>
                }
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>المرجع</th>
                      <th>وسيلة الإيداع</th>
                      <th>معرّف العملية</th>
                      <th>المبلغ المحلي</th>
                      <th>المعادل (ر.س)</th>
                      <th>الرصيد بعد العملية</th>
                      <th>التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deposits.map((e) => (
                      <tr key={`${e.orderNum}-${e.date}`}>
                        <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                          {e.orderNum}
                        </td>
                        <td className="fw-semibold">{e.method}</td>
                        <td className="font-monospace small" dir="ltr">
                          {e.target}
                        </td>
                        <td className="font-monospace" dir="ltr">
                          {e.localAmount || '—'}
                        </td>
                        <td className="font-monospace fw-bold text-brand-light" dir="ltr">
                          +{Number(e.sarAmount || 0).toFixed(2)} ر.س
                        </td>
                        <td className="font-monospace text-secondary" dir="ltr">
                          {e.balanceAfter !== null && e.balanceAfter !== undefined
                            ? fmt(e.balanceAfter)
                            : '—'}
                        </td>
                        <td className="text-muted small">{e.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>

        <Tab eventKey="purchases" title={`المشتريات الصادرة (${purchases.length})`}>
          <div className="raseed-panel">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
              <h2 className="mb-0" style={{ fontSize: '1.02rem' }}>
                سجل المشتريات المدفوعة من المحفظة
              </h2>
              <input
                type="search"
                className="form-control form-control-sm"
                style={{ maxWidth: '260px' }}
                placeholder="ابحث برقم الطلب أو اللعبة..."
                value={purchaseSearch}
                onChange={(e) => setPurchaseSearch(e.target.value)}
              />
            </div>

            {filteredPurchases.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد مشتريات من رصيد المحفظة"
                description="ستظهر هنا كل عملية شراء يتم خصمها مباشرة من رصيد محفظتك."
                action={
                  <Link to="/" className="btn btn-brand btn-sm">
                    تصفح المتجر
                  </Link>
                }
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>رقم الطلب</th>
                      <th>الخدمة والباقة</th>
                      <th>المعرّف</th>
                      <th>المبلغ المخصوم</th>
                      <th>الرصيد بعد العملية</th>
                      <th>التاريخ</th>
                      <th>تتبع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPurchases.map((e) => (
                      <tr key={`${e.orderNum}-${e.date}`}>
                        <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                          {e.orderNum}
                        </td>
                        <td className="fw-semibold">{e.details}</td>
                        <td className="font-monospace small" dir="ltr">
                          {e.target}
                        </td>
                        <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                          -{fmt(e.sarAmount)}
                        </td>
                        <td className="font-monospace text-secondary" dir="ltr">
                          {e.balanceAfter !== null && e.balanceAfter !== undefined
                            ? fmt(e.balanceAfter)
                            : '—'}
                        </td>
                        <td className="text-muted small">{e.date}</td>
                        <td>
                          <Link
                            to={`/track-order?order=${encodeURIComponent(e.orderNum)}`}
                            className="btn btn-ghost btn-sm"
                          >
                            تتبع
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>

        <Tab eventKey="all" title="كشف الحساب الكامل">
          <div className="raseed-panel">
            <h2 className="mb-3" style={{ fontSize: '1.02rem' }}>
              جميع حركات المحفظة
            </h2>
            {entries.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد حركات مسجلة في المحفظة حتى الآن"
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>المرجع</th>
                      <th>النوع</th>
                      <th>التفاصيل</th>
                      <th>المبلغ</th>
                      <th>الرصيد بعد العملية</th>
                      <th>التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((e) => (
                      <tr key={`${e.orderNum}-${e.type}-${e.date}`}>
                        <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                          {e.orderNum}
                        </td>
                        <td>
                          <span
                            className="px-2 py-1 rounded-1 fw-bold"
                            style={{
                              fontSize: '0.72rem',
                              background: e.type === 'in' ? 'var(--brand-soft)' : 'var(--accent-soft)',
                              color: e.type === 'in' ? 'var(--brand-light)' : 'var(--accent-light)',
                            }}
                          >
                            {e.type === 'in' ? 'إيداع وارد' : 'شراء صادر'}
                          </span>
                        </td>
                        <td className="fw-semibold">{e.details}</td>
                        <td
                          className={`font-monospace fw-bold ${e.type === 'in' ? 'text-brand-light' : 'text-accent-light'}`}
                          dir="ltr"
                        >
                          {e.type === 'in' ? '+' : '-'}
                          {fmt(e.sarAmount)}
                        </td>
                        <td className="font-monospace text-secondary" dir="ltr">
                          {e.balanceAfter !== null && e.balanceAfter !== undefined
                            ? fmt(e.balanceAfter)
                            : '—'}
                        </td>
                        <td className="text-muted small">{e.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>
      </Tabs>
    </div>
  );
}
