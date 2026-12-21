import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { useAuthStore } from "../lib/auth-store";
import { Link } from "react-router-dom";
import { formatPrice } from "../lib/format";
import { Icon } from "../components/ui/Icon";

export function MenuPage() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const [filter, setFilter] = useState("Semua");

  const { data } = useQuery({
    queryKey: ["menu-products"],
    queryFn: () => apiFetch<{ data: any[] }>("/products?per_page=100"),
  });

  const products = data?.data || [];
  const categories = useMemo(() => {
    const names = Array.from(new Set(products.map((p: any) => p.category?.name).filter(Boolean))) as string[];
    return ["Semua", ...names];
  }, [products]);

  const visible = useMemo(
    () => products.filter((p: any) => filter === "Semua" || p.category?.name === filter),
    [products, filter],
  );

  const adjust = useMutation({
    mutationFn: ({ productId, type, quantity }: any) =>
      apiFetch("/stock/adjust", { method: "POST", body: JSON.stringify({ product_id: productId, type, quantity }) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["menu-products"] }),
  });

  const canManage = user?.role === "admin" || user?.role === "manager";

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Katalog toko</p>
          <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Kelola Menu</h1>
        </div>
        {canManage && (
          <Link
            to="/menu/new"
            className="inline-flex items-center gap-2 rounded-xl bg-espresso px-4 py-3 text-xs font-bold text-white"
          >
            <Icon name="plus" size={16} /> Tambah
          </Link>
        )}
      </header>

      <div className="mb-5 flex gap-4 overflow-x-auto border-b border-surface-high">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`relative shrink-0 pb-3 text-xs font-bold transition-colors ${
              filter === item ? "text-espresso" : "text-on-surface-variant"
            }`}
          >
            {item}
            {filter === item && <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-espresso" />}
          </button>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs text-on-surface-variant">
          <strong className="text-on-surface">{visible.length} menu</strong> tersedia
        </p>
        <p className="text-[11px] text-on-surface-variant">Kelola stok langsung dari daftar</p>
      </div>

      <div className="space-y-3">
        {visible.map((p: any) => {
          const initials = p.name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((s: string) => s[0]?.toUpperCase())
            .join("");
          return (
            <article key={p.id} className="flex items-center gap-4 rounded-2xl border border-surface-high bg-white p-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#E7F2EB] text-sm font-extrabold text-espresso">
                {p.image_url ? <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" /> : initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold">{p.name}</h3>
                    <p className="mt-1 text-[11px] text-on-surface-variant">{p.category?.name || "Tanpa kategori"}</p>
                  </div>
                  <p className="shrink-0 text-sm font-bold text-espresso">{formatPrice(p.price)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-[11px] text-on-surface-variant">
                    Stok: <span className={`font-semibold ${p.stock <= (p.min_stock ?? 0) ? "text-danger" : "text-on-surface"}`}>{p.stock}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => adjust.mutate({ productId: p.id, type: "out", quantity: 1 })}
                      className="grid h-9 w-9 place-items-center rounded-xl border border-surface-high bg-surface-low text-on-surface"
                      aria-label={`Kurangi stok ${p.name}`}
                    >
                      <Icon name="minus" size={14} />
                    </button>
                    <button
                      onClick={() => adjust.mutate({ productId: p.id, type: "in", quantity: 1 })}
                      className="grid h-9 w-9 place-items-center rounded-xl bg-[#17221B] text-white"
                      aria-label={`Tambah stok ${p.name}`}
                    >
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        {visible.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#CDD2CB] bg-white p-10 text-center">
            <p className="text-sm font-bold">Menu belum tersedia</p>
            <p className="mt-2 text-[11px] text-on-surface-variant">Tambahkan menu baru untuk mulai berjualan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
