import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../lib/api";
import { formatPrice, formatDate, formatTime } from "../lib/format";
import { Icon } from "../components/ui/Icon";

export function ReceiptPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    apiFetch<{ data: any }>(`/orders/${orderId}`)
      .then((res) => setOrder(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return <div className="py-10 text-center text-sm text-on-surface-variant">Memuat struk...</div>;
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-sm py-10 text-center">
        <p className="text-sm font-bold">Struk tidak ditemukan</p>
        <button onClick={() => navigate("/overview")} className="mt-4 text-sm font-bold text-espresso">Kembali ke beranda</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md py-2">
      <div className="mb-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-semibold text-espresso">
          <span className="rotate-180"><Icon name="arrow" size={16} /></span> Kembali
        </button>
        <span className="rounded-full bg-success-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-espresso">
          {order.status === "paid" || order.status === "completed" ? "Lunas" : order.status}
        </span>
      </div>

      <div className="rounded-2xl border border-surface-high bg-white p-6 shadow-sm">
        <div className="text-center">
          <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl bg-espresso text-sm font-extrabold text-white">KM</div>
          <p className="text-base font-extrabold tracking-[-0.01em]">Kopag Malam</p>
          <p className="mt-1 text-[11px] text-on-surface-variant">Struk pembayaran</p>
        </div>

        <div className="mt-5 space-y-1 border-t border-dashed border-surface-high pt-4 text-[11px] text-on-surface-variant">
          <div className="flex justify-between gap-4"><span>No. Order</span><span className="font-semibold text-on-surface">{order.order_code}</span></div>
          <div className="flex justify-between gap-4"><span>Tanggal</span><span>{formatDate(order.created_at)}</span></div>
          <div className="flex justify-between gap-4"><span>Waktu</span><span>{formatTime(order.created_at)}</span></div>
          <div className="flex justify-between gap-4"><span>Metode</span><span className="capitalize">{order.payment_method || "-"}</span></div>
        </div>

        <div className="my-4 border-t border-dashed border-surface-high" />
        <div className="space-y-2">
          {order.items?.map((item: any) => (
            <div key={item.id} className="flex items-start justify-between gap-4 text-sm">
              <span className="text-on-surface">
                <span className="font-medium">{item.product_name}</span>
                <span className="text-on-surface-variant"> ×{item.quantity}</span>
              </span>
              <span className="shrink-0 font-medium">{formatPrice(item.line_total)}</span>
            </div>
          ))}
        </div>

        <div className="my-4 border-t border-dashed border-surface-high" />
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-on-surface-variant">Subtotal</span><span>{formatPrice(order.subtotal || 0)}</span></div>
          <div className="flex justify-between"><span className="text-on-surface-variant">Layanan</span><span>{formatPrice(order.service_fee || 0)}</span></div>
          <div className="flex justify-between border-t border-surface-high pt-2 text-base font-extrabold"><span>Total</span><span className="text-espresso">{formatPrice(order.total || 0)}</span></div>
          {order.paid_amount != null && (
            <>
              <div className="flex justify-between text-on-surface-variant"><span>Tunai</span><span>{formatPrice(order.paid_amount)}</span></div>
              <div className="flex justify-between font-semibold text-espresso"><span>Kembalian</span><span>{formatPrice(order.change_amount || 0)}</span></div>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-[10px] leading-5 text-on-surface-variant">Terima kasih sudah berbelanja di Kopag Malam.</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button onClick={() => navigate("/overview")} className="rounded-xl border border-surface-high bg-white py-3 text-sm font-bold text-on-surface">
          Beranda
        </button>
        <button onClick={() => navigate("/cash")} className="rounded-xl bg-espresso py-3 text-sm font-bold text-white">
          Order Baru
        </button>
      </div>
    </div>
  );
}
