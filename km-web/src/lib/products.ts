import type { Product } from "./types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const products: Product[] = [
  {
    id: 1,
    slug: "kopi-senja",
    name: "Kopi Senja",
    category: "Kopi",
    price: 28000,
    description:
      "Espresso dengan susu steamed dan hint karamel, lembut dan menenangkan untuk sore hari.",
    image: img("photo-1509042239860-f550ce710b93"),
    badge: "Terlaris",
    prepTime: "10-15 menit",
    servingOptions: ["hot", "iced"],
  },
  {
    id: 2,
    slug: "espresso-hitam",
    name: "Espresso Hitam",
    category: "Kopi",
    price: 22000,
    description: "Shot espresso pekat dengan crema tebal dan rasa cokelat gelap.",
    image: img("photo-1510591509098-f4fdc6d0ff04"),
    prepTime: "5-8 menit",
    servingOptions: ["hot"],
  },
  {
    id: 3,
    slug: "latte-vanila",
    name: "Latte Vanila",
    category: "Kopi",
    price: 32000,
    description: "Latte creamy dengan sirup vanila natural dan aroma lembut.",
    image: img("photo-1461023058943-07fcbe16d735"),
    badge: "Baru",
    prepTime: "10-15 menit",
    servingOptions: ["hot", "iced"],
  },
  {
    id: 4,
    slug: "cold-brew-madu",
    name: "Cold Brew Madu",
    category: "Kopi",
    price: 34000,
    description: "Kopi seduh dingin 18 jam dengan sentuhan madu dan jeruk.",
    image: img("photo-1461023058943-07fcbe16d735"),
    prepTime: "5 menit",
    servingOptions: ["iced"],
  },
  {
    id: 5,
    slug: "matcha-latte",
    name: "Matcha Latte",
    category: "Non Kopi",
    price: 30000,
    description: "Matcha premium dengan susu oat, rasa umami yang menenangkan.",
    image: img("photo-1515823064-d6e0c04616a7"),
    badge: "Terlaris",
    prepTime: "8-12 menit",
    servingOptions: ["hot", "iced"],
  },
  {
    id: 6,
    slug: "cokelat-hangat",
    name: "Cokelat Hangat",
    category: "Non Kopi",
    price: 26000,
    description: "Cokelat pekat dengan susu steamed dan sedikit kayu manis.",
    image: img("photo-1542990253-a781e04c0082"),
    prepTime: "8-10 menit",
    servingOptions: ["hot"],
  },
  {
    id: 7,
    slug: "teh-lemon-madu",
    name: "Teh Lemon Madu",
    category: "Non Kopi",
    price: 24000,
    description: "Teh hitam dengan lemon segar dan madu, ringan dan menyegarkan.",
    image: img("photo-1556679343-c7306c1976bc"),
    prepTime: "5 menit",
    servingOptions: ["hot", "iced"],
  },
  {
    id: 8,
    slug: "strawberry-soda",
    name: "Strawberry Soda",
    category: "Non Kopi",
    price: 27000,
    description: "Soda stroberi dengan sirup buah asli dan es batu.",
    image: img("photo-1556679343-c7306c1976bc"),
    badge: "Baru",
    prepTime: "5 menit",
    servingOptions: ["iced"],
  },
  {
    id: 9,
    slug: "croissant-butter",
    name: "Croissant Butter",
    category: "Pastry",
    price: 25000,
    description: "Croissant renyah berlapis dengan mentega Prancis.",
    image: img("photo-1549931319-a545dcf3bc73"),
    badge: "Terlaris",
    prepTime: "5 menit",
  },
  {
    id: 10,
    slug: "cinnamon-roll",
    name: "Cinnamon Roll",
    category: "Pastry",
    price: 28000,
    description: "Roti gulung kayu manis dengan glaze gula halus.",
    image: img("photo-1555507036-ab1f4038808a"),
    prepTime: "5 menit",
  },
  {
    id: 11,
    slug: "almond-danish",
    name: "Almond Danish",
    category: "Pastry",
    price: 30000,
    description: "Danish almond dengan krim almond dan taburan kacang.",
    image: img("photo-1555507036-ab1f4038808a"),
    badge: "Baru",
    prepTime: "5 menit",
  },
  {
    id: 12,
    slug: "chocolate-muffin",
    name: "Chocolate Muffin",
    category: "Pastry",
    price: 23000,
    description: "Muffin cokelat lembap dengan choco chips.",
    image: img("photo-1542990253-a781e04c0082"),
    prepTime: "5 menit",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}
