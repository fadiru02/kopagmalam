import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../lib/api";
import { useAuthStore } from "../lib/auth-store";
import { Icon } from "../components/ui/Icon";

export function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; account?: string }>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email) nextErrors.email = "Email wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Format email belum benar.";
    if (!password) nextErrors.password = "Kata sandi wajib diisi.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const data = await apiFetch<{ data: { token: string; user: any } }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAuth(data.data.token, data.data.user);
      navigate("/overview");
    } catch (err) {
      setErrors({ account: err instanceof Error ? err.message : "Email atau kata sandi tidak cocok." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-dim text-on-surface">
      <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-surface px-6 py-8 shadow-[0_0_40px_rgba(23,34,27,0.08)] sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-espresso text-sm font-extrabold text-white">
            KM
          </span>
          <div>
            <p className="text-sm font-extrabold tracking-[-0.01em]">Kopag Malam</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
              Point of Sale
            </p>
          </div>
        </div>

        <div className="mt-16 sm:mt-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-espresso">Akses karyawan</p>
          <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-[-0.04em]">Masuk ke akun</h1>
          <p className="mt-3 max-w-[320px] text-sm leading-6 text-on-surface-variant">
            Kelola transaksi dan operasional Kopag Malam dari satu tempat.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
          {errors.account && (
            <div role="alert" className="flex gap-3 rounded-xl border-l-4 border-danger bg-danger-soft p-4">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-danger text-[11px] font-bold text-white">
                !
              </span>
              <div>
                <p className="text-xs font-bold text-[#8F3224]">Gagal masuk</p>
                <p className="mt-1 text-[11px] leading-5 text-[#8F5147]">{errors.account}</p>
              </div>
            </div>
          )}

          <Field label="Email" error={errors.email}>
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email || errors.account) setErrors({});
              }}
              aria-invalid={Boolean(errors.email)}
              placeholder="nama@kopagmalam.id"
              type="email"
              autoComplete="email"
              className="h-12 w-full rounded-b-[11px] bg-transparent px-4 text-sm outline-none placeholder:text-[#A0A69F]"
            />
          </Field>

          <Field label="Kata sandi" error={errors.password}>
            <div className="flex items-center rounded-b-[11px]">
              <input
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password || errors.account) setErrors({});
                }}
                aria-invalid={Boolean(errors.password)}
                placeholder="Masukkan kata sandi"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className="h-12 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-[#A0A69F]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="h-12 px-4 text-[11px] font-bold text-espresso"
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
          </Field>

          <div className="flex items-center justify-between gap-4 pt-1 text-[11px]">
            <label className="flex items-center gap-2 font-semibold text-on-surface-variant">
              <input type="checkbox" className="h-4 w-4 accent-espresso" /> Ingat saya
            </label>
            <span className="font-semibold text-on-surface-variant">Hubungi admin bila lupa sandi</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-between rounded-xl bg-espresso px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-latte disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk ke aplikasi"}
            <Icon name="arrow" size={18} />
          </button>
        </form>

        <div className="mt-auto border-t border-surface-high pt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">Kopag Malam POS</p>
          <p className="mt-2 text-[11px] leading-5 text-on-surface-variant">
            Gunakan akun staff yang terdaftar untuk mengakses kasir, antrean, dan laporan.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C665E]">
        {label}
      </span>
      <div
        className={`rounded-xl border bg-white ${error ? "border-danger" : "border-[#CDD2CB] focus-within:border-espresso"}`}
      >
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-[10px] font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
