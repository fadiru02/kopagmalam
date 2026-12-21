import { Box, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { SearchField } from "@/components/catalog/SearchField";
import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { ProductCard } from "@/components/catalog/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { products } from "@/lib/products";

export const metadata = {
  title: "Katalog - kopagmalam",
  description: "Jelajahi menu kopi, non-kopi, dan pastry kopagmalam.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").toLowerCase().trim();
  const category = params.category ?? "Semua";

  const filtered = products.filter((product) => {
    const matchesCategory = category === "Semua" || product.category === category;
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <Section size="2">
      <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
        <Flex direction="column" gap="5">
          <Flex direction="column" gap="2">
            <Heading
              as="h1"
              style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(48px, 6vw, 72px)", lineHeight: 1 }}
            >
              Katalog
            </Heading>
            <Text size="3" style={{ color: "var(--brand-muted)", maxWidth: 560 }}>
              Temukan kopi, non-kopi, dan pastry yang dibuat dengan perhatian.
            </Text>
          </Flex>

          <Flex direction={{ initial: "column", md: "row" }} gap="4" align="end">
            <Box style={{ flex: 1, minWidth: 220 }}>
              <SearchField />
            </Box>
            <CategoryFilter />
          </Flex>

          {filtered.length === 0 ? (
            <EmptyState
              title="Menu tidak ditemukan"
              description="Coba kata kunci lain atau ganti kategori."
              ctaLabel="Lihat semua menu"
              ctaHref="/katalog"
            />
          ) : (
            <ProductGrid>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
          )}
        </Flex>
      </Box>
    </Section>
  );
}
