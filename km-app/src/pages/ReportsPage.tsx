import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { formatPrice } from "../lib/format";
import { Icon } from "../components/ui/Icon";

export function ReportsPage() {
  const { data } = useQuery({
    queryKey: ["reports-daily"],
    queryFn: () => apiFetch<{ data: any }>("/reports/daily"),
  });

  const summary = data?.data?.summary;

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Ringkasan bisnis</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Laporan</h1>
        <p className="mt-2 text-sm text-on-surface-variant">Pantau performa penjualan harian Kopag Malam.</p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-espresso p-5 text-white shadow-[0_8px_24px_rgba(23,107,70,0.18)]">
          <p className="text-[11px] font-semibold text-white/75">Omset hari ini</p>
          <p className="mt-3 text-2xl font-extrabold tracking-[-0.03em]">{formatPrice(summary?.revenue || 0)}</p>
          <p className="mt-5 text-[10px] font-semibold text-[#CFE8D9]">Total pendapatan tercatat</p>
        </div>
        <div className="rounded-2xl border border-surface-high bg-white p-5">
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-success-soft text-espresso">
            <Icon name="chart" size={18} />
          </div>
          <p className="text-2xl font-extrabold">{summary?.orders || 0}</p>
          <p className="mt-2 text-[11px] text-on-surface-variant">Jumlah order</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-[#CDD2CB] bg-white p-6">
        <p className="text-sm font-bold">Laporan lanjutan</p>
        <p className="mt-2 text-[11px] leading-5 text-on-surface-variant">
          Komposisi pembayaran, produk terlaris, dan Z-report akan ditambahkan di tahap berikutnya.
        </p>
      </div>
    </div>
  );
}
