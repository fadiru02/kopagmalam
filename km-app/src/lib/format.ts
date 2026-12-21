export function formatPrice(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

export function formatTime(value: string): string {
  return new Date(value).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}
