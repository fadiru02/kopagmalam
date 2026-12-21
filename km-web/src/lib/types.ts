export type ProductCategory = "Kopi" | "Non Kopi" | "Pastry";

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  image: string;
  badge?: "Terlaris" | "Baru";
  prepTime?: string;
  servingOptions?: Array<"hot" | "iced">;
};

export type Cart = Record<number, number>;

export type PickupMethod = "pickup" | "dine-in";
export type PaymentMethod = "qris" | "cash" | "card";

export type OrderItem = {
  product: Product;
  quantity: number;
  serving?: "hot" | "iced";
};

export type Order = {
  orderId: string;
  items: OrderItem[];
  customerName: string;
  whatsapp: string;
  pickupMethod: PickupMethod;
  paymentMethod: PaymentMethod;
  note?: string;
  subtotal: number;
  serviceFee: number;
  total: number;
  status: "Sedang diracik";
  createdAt: string;
};
