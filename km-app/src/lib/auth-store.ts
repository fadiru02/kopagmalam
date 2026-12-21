import { create } from "zustand";

export type StaffUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "manager" | "cashier" | "customer";
};

type AuthState = {
  token: string | null;
  user: StaffUser | null;
  setAuth: (token: string, user: StaffUser) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("staff_token"),
  user: JSON.parse(localStorage.getItem("staff_user") || "null"),
  setAuth: (token, user) => {
    localStorage.setItem("staff_token", token);
    localStorage.setItem("staff_user", JSON.stringify(user));
    set({ token, user });
  },
  clearAuth: () => {
    localStorage.removeItem("staff_token");
    localStorage.removeItem("staff_user");
    set({ token: null, user: null });
  },
}));
