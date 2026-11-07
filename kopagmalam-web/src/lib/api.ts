export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  stock: number;
  unit: string;
  is_featured: boolean;
  category?: { id: number; name: string } | null;
  media?: { original_url: string; preview_url?: string }[];
};

export type ProductListResponse = {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export async function getProducts(params?: {
  page?: number;
  perPage?: number;
  categoryId?: number;
  search?: string;
}): Promise<ProductListResponse> {
  const url = new URL(`${API_URL}/products`);
  url.searchParams.set("per_page", String(params?.perPage ?? 24));
  url.searchParams.set("page", String(params?.page ?? 1));
  if (params?.categoryId) {
    url.searchParams.set("filter[category_id]", String(params.categoryId));
  }
  if (params?.search) {
    url.searchParams.set("filter[search]", params.search);
  }

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Gagal memuat produk (${res.status})`);
  }
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`, { cache: "no-store" });
  if (!res.ok) throw new Error("Gagal memuat kategori");
  return res.json();
}