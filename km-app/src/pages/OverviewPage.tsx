import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../lib/api";
import { formatPrice } from "../lib/format";
import { Icon } from "../components/ui/Icon";

type OrderStatus = "pending" | "paid" | "processing" | "completed" | "cancelled";

const statusLabel: Record<string, string> = {
  pending: "Baru",
  paid: "Lunas",
  processing: "Diproses",
  completed: "Selesai",
  cancelled: "Batal",
};

export function OverviewPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const { data } = useQuery({
    queryKey: ["overview-orders"],
    queryFn: () => apiFetch<{ data: any[]; meta: any }>("/orders?per_page=50"),
    refetchInterval: 10000,
  });

  const orders = data?.data || [];
  const today = new Date().toDateString();
  const todayOrders = orders.filter((o: any) => o.created_at && new Date(o.created_at).toDateString() === today);
  const paidToday = todayOrders.filter((o: any) => ["paid", "processing", "completed"].includes(o.status));
  const revenue = paidToday.reduce((sum: number, o: any) => sum + (o.total || 0), 0);
  const activeOrders = orders.filter((o: any) => ["pending", "paid", "processing"].includes(o.status));

  const visibleOrders = useMemo(() => {
    const base = orders.filter((o: any) => o.status !== "cancelled");
    const filtered = filter === "all" ? base : base.filter((o: any) => o.status === filter);
    return filtered.slice(0, 8);
  }, [orders, filter]);

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
            Shift hari ini · {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Beranda Kasir</h1>
        </div>
        <button
          onClick={() => navigate("/queue")}
          className="relative grid h-11 w-11 place-items-center rounded-xl border border-surface-high bg-white text-[#344238] shadow-sm"
          aria-label="Lihat antrean"
        >
          <Icon name="bell" size={20} />
          {activeOrders.length > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D65D43]" />}
        </button>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-espresso p-5 text-white shadow-[0_8px_24px_rgba(23,107,70,0.18)]">
          <p className="text-[11px] font-semibold text-white/75">Penjualan hari ini</p>
          <p className="mt-3 text-2xl font-extrabold tracking-[-0.03em]">{formatPrice(revenue)}</p>
          <p className="mt-5 text-[10px] font-semibold text-[#CFE8D9]">{paidToday.length} transaksi selesai</p>
        </div>
        <div className="rounded-2xl border border-surface-high bg-white p-5">
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#C45C31]">
            <Icon name="receipt" size={18} />
          </div>
          <p className="text-2xl font-extrabold">{activeOrders.length}</p>
          <p className="mt-2 text-[11px] text-on-surface-variant">Pesanan aktif</p>
        </div>
      </section>

      <section className="mb-8">
        <button
          onClick={() => navigate("/cash")}
          className="flex w-full items-center justify-between rounded-2xl bg-[#17221B] p-5 text-left text-white shadow-[0_10px_28px_rgba(23,34,27,0.18)] transition-transform hover:translate-y-[-1px]"
        >
          <span className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-espresso">
              <Icon name="wallet" size={20} />
            </span>
            <span>
              <strong className="block text-sm font-bold">Bayar tunai</strong>
              <span className="mt-1 block text-[11px] text-white/65">Pilih menu dan hitung kembalian</span>
            </span>
          </span>
          <Icon name="arrow" size={18} />
        </button>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-on-surface-variant">Antrean dapur</p>
            <h2 className="mt-2 text-lg font-bold tracking-[-0.02em]">Pesanan masuk</h2>
          </div>
          <button onClick={() => navigate("/queue")} className="text-xs font-bold text-espresso">
            Lihat semua
          </button>
        </div>

        <div className="scrollbar-none mb-4 flex gap-2 overflow-x-auto pb-1">
          {([
            ["all", "Semua"],
            ["pending", "Baru"],
            ["paid", "Lunas"],
            ["processing", "Diproses"],
            ["completed", "Selesai"],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                filter === key
                  ? "border-espresso bg-espresso text-white"
                  : "border-surface-high bg-white text-on-surface-variant hover:border-[#B9C8BE]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleOrders.map((order: any) => (
            <OrderCard key={order.id} order={order} onOpen={() => navigate("/queue")} />
          ))}
          {visibleOrders.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#CDD2CB] bg-white p-8 text-center">
              <p className="text-sm font-bold">Belum ada pesanan</p>
              <p className="mt-2 text-[11px] text-on-surface-variant">Pesanan dengan status ini akan tampil di sini.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function OrderCard({ order, onOpen }: { order: any; onOpen: () => void }) {
  const status = order.status as string;
  const tone =
    status === "pending"
      ? "bg-[#FFF0E8] text-[#A84925]"
      : status === "processing"
        ? "bg-info-soft text-info"
        : status === "paid"
          ? "bg-[#F3F7E8] text-[#6A7A2A]"
          : status === "completed"
            ? "bg-success-soft text-espresso"
            : "bg-surface-low text-on-surface-variant";

  const time = order.created_at
    ? new Date(order.created_at).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    : "-";

  return (
    <article className="rounded-2xl border border-surface-high bg-white p-4 shadow-[0_1px_2px_rgba(23,34,27,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-extrabold">{order.order_code || `#${order.id}`}</h3>
            <span className={`rounded-md px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] ${tone}`}>
              {statusLabel[status] || status}
            </span>
          </div>
          <p className="mt-2 text-[11px] font-semibold text-on-surface-variant">
            {order.pickup_method === "delivery" ? "Antar" : "Ambil sendiri"} · {time}
          </p>
        </div>
        <strong className="shrink-0 text-sm text-espresso">{formatPrice(order.total || 0)}</strong>
      </div>
      <div className="my-4 border-y border-dashed border-surface-high py-3">
        {(order.items || []).slice(0, 3).map((item: any) => (
          <p key={item.id} className="text-[11px] leading-5 text-on-surface-variant">
            {item.quantity}× {item.product_name}
          </p>
        ))}
        {(order.items || []).length > 3 && (
          <p className="text-[11px] leading-5 text-on-surface-variant">+{order.items.length - 3} item lainnya</p>
        )}
        {(!order.items || order.items.length === 0) && (
          <p className="text-[11px] leading-5 text-on-surface-variant">Detail item tidak tersedia</p>
        )}
      </div>
      <button
        onClick={onOpen}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-surface-high bg-surface-low py-3 text-xs font-bold text-on-surface hover:border-[#B9C8BE]"
      >
        Kelola di antrean <Icon name="arrow" size={14} />
      </button>
    </article>
  );
}
