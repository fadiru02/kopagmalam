import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { formatPrice } from "../lib/format";
import { Icon } from "../components/ui/Icon";

const FILTERS = [
  { key: "pending", label: "Menunggu" },
  { key: "paid", label: "Lunas" },
  { key: "processing", label: "Disiapkan" },
  { key: "completed", label: "Selesai" },
] as const;

const statusTone: Record<string, string> = {
  pending: "bg-[#FFF0E8] text-[#A84925]",
  paid: "bg-[#F3F7E8] text-[#6A7A2A]",
  processing: "bg-info-soft text-info",
  completed: "bg-success-soft text-espresso",
  cancelled: "bg-surface-low text-on-surface-variant",
};

const statusLabel: Record<string, string> = {
  pending: "Menunggu",
  paid: "Lunas",
  processing: "Disiapkan",
  completed: "Selesai",
  cancelled: "Batal",
};

export function QueuePage() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("paid");

  const { data, isLoading } = useQuery({
    queryKey: ["queue"],
    queryFn: () => apiFetch<{ data: any[] }>(`/orders?per_page=50`),
    refetchInterval: 10000,
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      apiFetch(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["queue"] }),
  });

  const all = data?.data || [];
  const tickets = all.filter((t: any) => t.status === filter);

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Antrean dapur</p>
          <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Pesanan Masuk</h1>
          <p className="mt-2 text-sm text-on-surface-variant">Pantau dan perbarui status pesanan secara real-time.</p>
        </div>
        <div className="rounded-xl border border-surface-high bg-white px-3 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">Aktif</p>
          <p className="text-lg font-extrabold text-espresso">{all.filter((t: any) => ["pending", "paid", "processing"].includes(t.status)).length}</p>
        </div>
      </header>

      <div className="scrollbar-none mb-5 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
              filter === f.key
                ? "border-espresso bg-espresso text-white"
                : "border-surface-high bg-white text-on-surface-variant hover:border-[#B9C8BE]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-surface-high bg-white p-8 text-center text-sm text-on-surface-variant">Memuat antrean...</div>
      ) : tickets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CDD2CB] bg-white p-10 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-surface-low text-on-surface-variant">
            <Icon name="receipt" size={22} />
          </div>
          <p className="text-sm font-bold">Belum ada pesanan</p>
          <p className="mt-2 text-[11px] text-on-surface-variant">Pesanan dengan status ini akan tampil di sini.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((t: any) => {
            const time = t.created_at
              ? new Date(t.created_at).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
              : "-";
            return (
              <article key={t.id} className="rounded-2xl border border-surface-high bg-white p-4 shadow-[0_1px_2px_rgba(23,34,27,0.03)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold">{t.order_code}</h3>
                      <span className={`rounded-md px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] ${statusTone[t.status] || "bg-surface-low text-on-surface-variant"}`}>
                        {statusLabel[t.status] || t.status}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] font-semibold text-on-surface-variant">
                      {t.pickup_method === "delivery" ? "Antar" : "Ambil sendiri"} · {time}
                    </p>
                  </div>
                  <strong className="text-sm text-espresso">{formatPrice(t.total || 0)}</strong>
                </div>

                <div className="my-4 border-y border-dashed border-surface-high py-3">
                  {(t.items || []).map((i: any) => (
                    <p key={i.id} className="text-[11px] leading-5 text-on-surface-variant">
                      {i.quantity}× {i.product_name}
                    </p>
                  ))}
                  {(!t.items || t.items.length === 0) && <p className="text-[11px] text-on-surface-variant">Detail item tidak tersedia</p>}
                </div>

                <div className="flex flex-wrap gap-2">
                  {t.status === "pending" && (
                    <ActionButton
                      label="Tandai lunas"
                      onClick={() => updateStatus.mutate({ id: t.id, status: "paid" })}
                      busy={updateStatus.isPending}
                    />
                  )}
                  {t.status === "paid" && (
                    <ActionButton
                      label="Mulai siapkan"
                      onClick={() => updateStatus.mutate({ id: t.id, status: "processing" })}
                      busy={updateStatus.isPending}
                    />
                  )}
                  {t.status === "processing" && (
                    <ActionButton
                      label="Tandai selesai"
                      onClick={() => updateStatus.mutate({ id: t.id, status: "completed" })}
                      busy={updateStatus.isPending}
                      tone="success"
                    />
                  )}
                  {t.status === "completed" && (
                    <div className="flex items-center gap-2 py-1 text-[11px] font-bold text-espresso">
                      <Icon name="check" size={15} /> Pesanan selesai
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ActionButton({
  label,
  onClick,
  busy,
  tone = "primary",
}: {
  label: string;
  onClick: () => void;
  busy?: boolean;
  tone?: "primary" | "success";
}) {
  return (
    <button
      onClick={onClick}
      disabled={busy}
      className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-white disabled:opacity-60 ${
        tone === "success" ? "bg-success" : "bg-[#17221B]"
      }`}
    >
      {label}
      <Icon name="arrow" size={14} />
    </button>
  );
}
