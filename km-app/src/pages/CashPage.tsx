import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { formatPrice } from "../lib/format";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/ui/Icon";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  serving_options?: string[] | null;
  image_url?: string;
};

export function CashPage() {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: () => apiFetch<{ data: Product[] }>("/products"),
  });
  const products = (data?.data || []).filter((p) => p.stock > 0 || true);

  const [cart, setCart] = useState<Record<number, number>>({});
  const [cashInput, setCashInput] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ code: string; change: number } | null>(null);

  const items = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = products.find((p) => p.id === Number(id));
          return product ? { product, quantity: qty } : null;
        })
        .filter(Boolean) as { product: Product; quantity: number }[],
    [cart, products],
  );

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const serviceFee = items.length ? 2000 : 0;
  const total = subtotal + serviceFee;
  const cash = Number(cashInput || 0);
  const change = Math.max(0, cash - total);

  function updateQty(id: number, delta: number) {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[id] || 0) + delta);
      const next = { ...prev, [id]: nextQty };
      if (!nextQty) delete next[id];
      return next;
    });
    setError("");
  }

  async function confirmPay() {
    if (!items.length) {
      setError("Pilih minimal satu menu untuk melanjutkan.");
      return;
    }
    if (!cashInput) {
      setError("Masukkan nominal uang yang diterima.");
      return;
    }
    if (cash < total) {
      setError(`Uang diterima kurang ${formatPrice(total - cash)}.`);
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        customer_name: "Walk-in",
        whatsapp: "",
        pickup_method: "pickup",
        payment_method: "cash",
        pay_now: true,
        paid_amount: cash,
        items: items.map((i) => ({
          product_id: i.product.id,
          quantity: i.quantity,
          serving: i.product.serving_options?.[0],
        })),
      };
      const res = await apiFetch<{ data: { order_code: string } }>("/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSuccess({ code: res.data.order_code, change: cash - total });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan pembayaran.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-lg py-6">
        <div className="rounded-2xl border border-surface-high bg-white p-8 text-center shadow-sm">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success-soft text-espresso">
            <Icon name="check" size={30} strokeWidth={2.4} />
          </div>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
            Pembayaran berhasil
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.03em]">Kembalian {formatPrice(success.change)}</h2>
          <p className="mt-2 text-sm leading-6 text-on-surface-variant">
            Transaksi {success.code} telah dicatat sebagai pembayaran tunai.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => navigate(`/receipt/${success.code}`)}
              className="rounded-xl border border-surface-high bg-white px-4 py-3 text-sm font-bold text-on-surface"
            >
              Lihat struk
            </button>
            <button
              onClick={() => {
                setCart({});
                setCashInput("");
                setError("");
                setSuccess(null);
              }}
              className="rounded-xl bg-espresso px-4 py-3 text-sm font-bold text-white"
            >
              Order baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Transaksi langsung</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Pembayaran Tunai</h1>
        <p className="mt-2 text-sm text-on-surface-variant">Pilih menu, terima uang, dan hitung kembalian secara otomatis.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
        <section className="rounded-2xl border border-surface-high bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">1. Pilih menu</p>
            <span className="text-xs font-semibold text-on-surface-variant">{products.length} menu</span>
          </div>
          <div className="space-y-3">
            {products.map((product) => {
              const qty = cart[product.id] || 0;
              return (
                <div key={product.id} className="flex items-center gap-4 rounded-xl border border-surface-high bg-surface p-3 sm:p-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#E7F2EB] text-[11px] font-extrabold text-espresso">
                    {product.name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase())
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{product.name}</p>
                    <p className="mt-1 text-[11px] font-semibold text-espresso">{formatPrice(product.price)}</p>
                    <p className="mt-1 text-[10px] text-on-surface-variant">Stok: {product.stock}</p>
                  </div>
                  <div className="flex items-center rounded-xl border border-[#CDD2CB] bg-white">
                    <button
                      onClick={() => updateQty(product.id, -1)}
                      className="grid h-9 w-9 place-items-center text-on-surface"
                      aria-label={`Kurangi ${product.name}`}
                    >
                      <Icon name="minus" size={14} />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{qty}</span>
                    <button
                      onClick={() => updateQty(product.id, 1)}
                      className="grid h-9 w-9 place-items-center rounded-r-[11px] bg-[#17221B] text-white"
                      aria-label={`Tambah ${product.name}`}
                    >
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
            {products.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#CDD2CB] p-8 text-center text-sm text-on-surface-variant">
                Belum ada menu tersedia.
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-surface-high bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">2. Uang diterima</p>
            <strong className="text-sm">Total {formatPrice(total)}</strong>
          </div>

          <div className="space-y-3 rounded-xl border border-surface-high bg-surface p-4">
            <div className="flex items-center justify-between text-xs text-on-surface-variant">
              <span>Subtotal ({totalItems} item)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-on-surface-variant">
              <span>Biaya layanan</span>
              <span>{formatPrice(serviceFee)}</span>
            </div>
            <div className="border-t border-dashed border-surface-high pt-3 flex items-center justify-between">
              <span className="text-sm font-bold">Total tagihan</span>
              <span className="text-lg font-extrabold text-espresso">{formatPrice(total)}</span>
            </div>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C665E]">Nominal tunai</span>
            <span className={`flex h-12 items-center rounded-xl border bg-white px-4 ${error ? "border-danger" : "border-[#CDD2CB] focus-within:border-espresso"}`}>
              <span className="mr-2 text-xs font-bold text-on-surface-variant">Rp</span>
              <input
                value={cashInput}
                onChange={(e) => {
                  setCashInput(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                inputMode="numeric"
                placeholder="0"
                className="h-full min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-[#A0A69F]"
              />
            </span>
          </label>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {["pas", "50000", "100000", "150000"].map((v) => (
              <button
                key={v}
                onClick={() => {
                  setCashInput(v === "pas" ? String(total) : v);
                  setError("");
                }}
                className="rounded-lg border border-[#CDD2CB] bg-white py-2 text-[10px] font-bold text-on-surface hover:border-espresso"
              >
                {v === "pas" ? "Uang pas" : `${Number(v) / 1000}rb`}
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-xl border-l-4 border-danger bg-danger-soft p-3 text-[11px] font-semibold text-danger">
              {error}
            </p>
          )}

          <div className="mt-6 border-y border-surface-high py-4">
            <div className="flex items-center justify-between text-xs text-on-surface-variant">
              <span>{totalItems} menu dipilih</span>
              <span>Diterima {formatPrice(cash)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm font-bold">Kembalian</span>
              <strong className={`text-2xl font-extrabold ${cash >= total && total > 0 ? "text-espresso" : "text-on-surface-variant"}`}>
                {formatPrice(total > 0 ? change : 0)}
              </strong>
            </div>
          </div>

          <button
            onClick={confirmPay}
            disabled={submitting}
            className="mt-6 flex w-full items-center justify-between rounded-xl bg-espresso px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-latte disabled:opacity-60"
          >
            {submitting ? "Memproses..." : "Simpan pembayaran"}
            <Icon name="arrow" size={18} />
          </button>
        </section>
      </div>
    </div>
  );
}
