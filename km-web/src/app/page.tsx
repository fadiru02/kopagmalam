import Image from "next/image";
import Link from "next/link";
import { Box, Button, Flex, Grid, Heading, Section, Text } from "@radix-ui/themes";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { products } from "@/lib/products";

export const metadata = {
  title: "kopagmalam",
  description: "Kopi pilihan, pastry hangat, dan ruang kecil untuk pulang sejenak.",
};

const featured = products.filter((product) => product.badge === "Terlaris").slice(0, 3);

const values = [
  { title: "Biji yang jujur", body: "Kami pilih biji dari petani yang kami kenal, disangrai kecil-kecil." },
  { title: "Dibuat hari ini", body: "Pastry dan kue dibuat segar setiap pagi di dapur cafe." },
  { title: "Lebih sedikit sampah", body: "Cangkir reusable dan pengurangan plastik di setiap pesanan." },
];

export default function HomePage() {
  return (
    <>
      <Section size="2" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <Flex
          direction={{ initial: "column", md: "row" }}
          align="center"
          gap="6"
          className="site-container"
          style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}
        >
          <Flex direction="column" gap="4" style={{ flex: 1 }}>
            <Text
              size="1"
              weight="bold"
              style={{
                color: "var(--brand-terracotta-dark)",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                fontSize: 11,
              }}
            >
              Cafe lingkungan
            </Text>
            <Heading
              as="h1"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontSize: "clamp(56px, 8vw, 84px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              Kopi pilihan, pastry hangat, dan ruang kecil untuk pulang sejenak.
            </Heading>
            <Text size="4" style={{ color: "var(--brand-muted)", maxWidth: 520, lineHeight: 1.6 }}>
              kopagmalam adalah tempat singgah sebentar dari hari yang ramai. Datang untuk kopi yang jujur, tinggal untuk ketenangannya.
            </Text>
            <Flex gap="3" wrap="wrap">
              <Button
                asChild
                radius="full"
                size="3"
                style={{ background: "var(--brand-forest)", color: "white" }}
              >
                <Link href="/katalog">Lihat menu</Link>
              </Button>
              <Button asChild variant="ghost" radius="full" size="3">
                <Link href="/tentang">Cerita kami</Link>
              </Button>
            </Flex>
            <Flex gap="4" wrap="wrap" mt="2">
              <Text size="2" style={{ color: "var(--brand-muted)" }}>★ 4.8 dari 200+ ulasan</Text>
              <Text size="2" style={{ color: "var(--brand-muted)" }}>Estimasi 15-25 menit</Text>
            </Flex>
          </Flex>

          <Box style={{ flex: 1, position: "relative", width: "100%", aspectRatio: "4 / 5", borderRadius: "32px 48px 32px 48px", overflow: "hidden" }}>
            <Image
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
              alt="Kopi senja di atas meja kayu"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Flex>
      </Section>

      <Section size="2">
        <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
          <Flex direction="column" gap="5">
            <Flex direction={{ initial: "column", md: "row" }} justify="between" align="end" gap="3">
              <Heading
                as="h2"
                style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 5vw, 48px)", lineHeight: 1 }}
              >
                Favorit pelanggan
              </Heading>
              <Link
                href="/katalog"
                style={{ color: "var(--brand-forest)", textDecoration: "underline", fontWeight: 600, fontSize: 14 }}
              >
                Lihat semua
              </Link>
            </Flex>
            <ProductGrid>
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
          </Flex>
        </Box>
      </Section>

      <Section size="2" style={{ background: "var(--brand-linen)" }}>
        <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
          <Grid columns={{ initial: "1", md: "3" }} gap="5">
            {values.map((value) => (
              <Flex key={value.title} direction="column" gap="2">
                <Heading
                  as="h3"
                  style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 24, lineHeight: 1.1 }}
                >
                  {value.title}
                </Heading>
                <Text size="3" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
                  {value.body}
                </Text>
              </Flex>
            ))}
          </Grid>
        </Box>
      </Section>
    </>
  );
}
