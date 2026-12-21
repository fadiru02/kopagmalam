import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../lib/auth-store";
import { Icon } from "../components/ui/Icon";

export function SettingsPage() {
  const navigate = useNavigate();
  const { user, clearAuth } = useAuthStore();

  const initials = (user?.name || "KM")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const items: { icon: "user" | "store" | "shield" | "wallet" | "box" | "chart" | "help"; label: string; detail: string; to?: string }[] = [
    { icon: "user", label: "Profil saya", detail: user?.email || "Akun staff" },
    { icon: "store", label: "Detail toko", detail: "Kopag Malam" },
    { icon: "shield", label: "Peran akses", detail: `Masuk sebagai ${user?.role || "-"}` },
    { icon: "box", label: "Inventori", detail: "Riwayat pergerakan stok", to: "/inventory" },
    { icon: "chart", label: "Laporan", detail: "Ringkasan penjualan harian", to: "/reports" },
    { icon: "help", label: "Bantuan", detail: "Hubungi admin untuk dukungan" },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">Preferensi akun</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Pengaturan</h1>
      </header>

      <section className="mb-6 flex items-center gap-4 rounded-2xl bg-[#17221B] p-5 text-white shadow-[0_10px_28px_rgba(23,34,27,0.16)]">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#D6E7DC] text-base font-extrabold text-espresso">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold">{user?.name || "Staff Kopag Malam"}</h2>
          <p className="mt-1 truncate text-[11px] text-white/65">{user?.email || "-"}</p>
          <p className="mt-2 inline-flex rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/80">
            {user?.role || "staff"}
          </p>
        </div>
      </section>

      <section>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-on-surface-variant">Akun & toko</p>
        <div className="overflow-hidden rounded-2xl border border-surface-high bg-white">
          {items.map((item, index) => {
            const Wrapper: any = item.to ? "button" : "div";
            return (
              <Wrapper
                key={item.label}
                onClick={item.to ? () => navigate(item.to!) : undefined}
                className={`flex w-full items-center gap-4 p-4 text-left ${index !== items.length - 1 ? "border-b border-surface-high" : ""} ${item.to ? "hover:bg-surface-low" : ""}`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-low text-[#455047]">
                  <Icon name={item.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold">{item.label}</span>
                  <span className="mt-1 block text-[11px] text-on-surface-variant">{item.detail}</span>
                </span>
                {item.to && (
                  <span className="text-[#9AA198]">
                    <Icon name="chevron" size={16} />
                  </span>
                )}
              </Wrapper>
            );
          })}
        </div>

        <button
          onClick={() => {
            clearAuth();
            navigate("/login");
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E0B9B1] bg-[#FFF7F5] py-4 text-sm font-bold text-danger"
        >
          <Icon name="logout" size={17} /> Keluar dari akun
        </button>
        <p className="py-6 text-center text-[10px] text-on-surface-variant">Kopag Malam POS · Versi 1.0.0</p>
      </section>
    </div>
  );
}
