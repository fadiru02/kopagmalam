export function formatPrice(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function formatOrderNumber(id: string): string {
  return id.startsWith("#") ? id : `#${id}`;
}
