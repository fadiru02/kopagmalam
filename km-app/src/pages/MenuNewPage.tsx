import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";
import { useAuthStore } from "../lib/auth-store";
import { Icon } from "../components/ui/Icon";

export function MenuNewPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiFetch<{ data: any[] }>("/categories"),
  });

  const [form, setForm] = useState({
    name: "",
    slug: "",
    category_id: "",
    description: "",
    price: "",
    stock: "0",
    min_stock: "5",
    is_active: true,
    image_url: "",
    prep_time: "",
    serving_hot: false,
    serving_iced: false,
  });
  const [error, setError] = useState("");

  const create = useMutation({
    mutationFn: (payload: any) => apiFetch("/products", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/menu");
    },
    onError: (e: any) => setError(e?.message || "Gagal menyimpan menu."),
  });

  function updateField(key: string, value: any) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  function generateSlug(name: string) {
    return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const serving_options: string[] = [];
    if (form.serving_hot) serving_options.push("hot");
    if (form.serving_iced) serving_options.push("iced");

    const payload = {
      category_id: Number(form.category_id),
      name: form.name.trim(),
      slug: form.slug.trim() || generateSlug(form.name),
      description: form.description.trim() || null,
      price: Number(form.price),
      stock: Number(form.stock),
      min_stock: Number(form.min_stock),
      is_active: form.is_active,
      image_url: form.image_url.trim() || null,
      prep_time: form.prep_time.trim() || null,
      serving_options: serving_options.length ? serving_options : null,
    };

    create.mutate(payload);
  }

  if (user?.role !== "admin" && user?.role !== "manager") {
    return <div className="py-10 text-center text-sm text-on-surface-variant">Akses ditolak.</div>;
  }

  const categories = categoriesData?.data || [];

  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={() => navigate("/menu")} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-espresso">
        <span className="rotate-180"><Icon name="arrow" size={16} /></span> Kembali
      </button>
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Katalog toko</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Tambah Menu Baru</h1>
        <p className="mt-2 text-sm text-on-surface-variant">Lengkapi detail menu agar siap dijual di kasir.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-surface-high bg-white p-5 sm:p-6">
        {error && (
          <div role="alert" className="rounded-xl border-l-4 border-danger bg-danger-soft p-4 text-[11px] font-semibold text-danger">
            {error}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nama menu">
            <input className={inputClass} value={form.name} onChange={(e) => { updateField("name", e.target.value); if (!form.slug) updateField("slug", generateSlug(e.target.value)); }} placeholder="Contoh: Kopi Susu Aren" required />
          </Field>
          <Field label="Slug">
            <input className={inputClass} value={form.slug} onChange={(e) => updateField("slug", e.target.value)} placeholder="kopi-susu-aren" required />
          </Field>
        </div>

        <Field label="Kategori">
          <select className={inputClass} value={form.category_id} onChange={(e) => updateField("category_id", e.target.value)} required>
            <option value="">Pilih kategori</option>
            {categories.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Deskripsi">
          <textarea className={`${inputClass} min-h-[96px] py-3`} value={form.description} onChange={(e) => updateField("description", e.target.value)} placeholder="Deskripsi singkat menu" />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Harga (Rp)">
            <input type="number" min={0} className={inputClass} value={form.price} onChange={(e) => updateField("price", e.target.value)} placeholder="25000" required />
          </Field>
          <Field label="Stok awal">
            <input type="number" min={0} className={inputClass} value={form.stock} onChange={(e) => updateField("stock", e.target.value)} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Minimum stok">
            <input type="number" min={0} className={inputClass} value={form.min_stock} onChange={(e) => updateField("min_stock", e.target.value)} />
          </Field>
          <Field label="Estimasi waktu">
            <input className={inputClass} value={form.prep_time} onChange={(e) => updateField("prep_time", e.target.value)} placeholder="10-15 menit" />
          </Field>
        </div>

        <Field label="URL gambar (opsional)">
          <input className={inputClass} value={form.image_url} onChange={(e) => updateField("image_url", e.target.value)} placeholder="https://..." />
        </Field>

        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C665E]">Opsi & status</p>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface">
              <input type="checkbox" checked={form.serving_hot} onChange={(e) => updateField("serving_hot", e.target.checked)} className="h-4 w-4 accent-espresso" /> Panas
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface">
              <input type="checkbox" checked={form.serving_iced} onChange={(e) => updateField("serving_iced", e.target.checked)} className="h-4 w-4 accent-espresso" /> Dingin
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-on-surface">
              <input type="checkbox" checked={form.is_active} onChange={(e) => updateField("is_active", e.target.checked)} className="h-4 w-4 accent-espresso" /> Aktif
            </label>
          </div>
        </div>

        <div className="grid gap-3 border-t border-surface-high pt-5 sm:grid-cols-2">
          <button type="button" onClick={() => navigate("/menu")} className="rounded-xl border border-surface-high bg-white py-3 text-sm font-bold text-on-surface">
            Batal
          </button>
          <button type="submit" disabled={create.isPending} className="rounded-xl bg-espresso py-3 text-sm font-bold text-white disabled:opacity-60">
            {create.isPending ? "Menyimpan..." : "Simpan menu"}
          </button>
        </div>
      </form>
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-[#CDD2CB] bg-white px-4 text-sm outline-none transition-colors placeholder:text-[#A0A69F] focus:border-espresso";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C665E]">{label}</span>
      {children}
    </label>
  );
}
