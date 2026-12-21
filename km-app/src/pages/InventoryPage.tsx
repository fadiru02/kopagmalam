import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { Icon } from "../components/ui/Icon";
import { useNavigate } from "react-router-dom";

export function InventoryPage() {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["inventory-movements"],
    queryFn: () => apiFetch<{ data: any[] }>("/stock/movements?limit=20"),
  });

  const movements = data?.data || [];

  return (
    <div className="mx-auto max-w-4xl">
      <button onClick={() => navigate(-1)} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-espresso">
        <span className="rotate-180"><Icon name="arrow" size={16} /></span> Kembali
      </button>
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Stok & inventori</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Inventori</h1>
        <p className="mt-2 text-sm text-on-surface-variant">Riwayat pergerakan stok terbaru.</p>
      </header>

      <div className="space-y-3">
        {movements.map((m: any) => (
          <div key={m.id} className="rounded-2xl border border-surface-high bg-white p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold">{m.product?.name || "Produk"}</p>
                <p className="mt-1 text-[11px] text-on-surface-variant">{m.note || "Tanpa catatan"}</p>
              </div>
              <span className={`rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] ${m.type === "in" ? "bg-success-soft text-espresso" : "bg-[#FFF0E8] text-[#A84925]"}`}>
                {m.type === "in" ? "Masuk" : "Keluar"} · {m.quantity}
              </span>
            </div>
          </div>
        ))}
        {movements.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#CDD2CB] bg-white p-10 text-center">
            <p className="text-sm font-bold">Belum ada pergerakan stok</p>
            <p className="mt-2 text-[11px] text-on-surface-variant">Perubahan stok akan tercatat di sini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
