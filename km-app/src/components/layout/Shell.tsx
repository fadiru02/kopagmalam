import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../lib/auth-store";
import { Icon } from "../ui/Icon";

type NavItem = {
  to: string;
  label: string;
  icon: "home" | "wallet" | "receipt" | "menu" | "chart" | "settings" | "box";
  adminOnly?: boolean;
};

const navItems: NavItem[] = [
  { to: "/overview", label: "Beranda", icon: "home" },
  { to: "/cash", label: "Kasir", icon: "wallet" },
  { to: "/queue", label: "Antrean", icon: "receipt" },
  { to: "/menu", label: "Menu", icon: "menu" },
  { to: "/reports", label: "Laporan", icon: "chart", adminOnly: true },
  { to: "/settings", label: "Setelan", icon: "settings" },
];

export function Shell() {
  const navigate = useNavigate();
  const { token, user } = useAuthStore();

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  if (!token || !user) return null;

  const items = navItems.filter((item) => !item.adminOnly || user.role === "admin" || user.role === "manager");

  return (
    <div className="min-h-screen bg-surface-dim text-on-surface">
      <div className="mx-auto min-h-screen max-w-[960px] bg-surface shadow-[0_0_40px_rgba(23,34,27,0.08)]">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-surface-high bg-surface/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-espresso text-sm font-extrabold text-white">
              KM
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-[-0.01em]">Kopag Malam</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                Point of Sale
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold">{user.name}</p>
              <p className="text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">{user.role}</p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-surface-low text-[11px] font-bold text-espresso">
              {user.name
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase())
                .join("") || "KM"}
            </span>
          </div>
        </header>

        <main className="px-4 pb-28 pt-5 sm:px-6">
          <Outlet />
        </main>

        <nav className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[960px] -translate-x-1/2 border-t border-surface-high bg-white/95 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-semibold transition-colors ${
                  isActive ? "text-espresso" : "text-on-surface-variant hover:text-on-surface"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute top-0 h-[3px] w-8 rounded-full bg-espresso" />}
                  <Icon name={item.icon} size={20} strokeWidth={isActive ? 2.2 : 1.7} />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
