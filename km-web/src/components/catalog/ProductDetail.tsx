"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Button,
  Flex,
  Heading,
  Section,
  Text,
} from "@radix-ui/themes";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ServingToggle } from "@/components/ui/ServingToggle";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { getRelatedProducts } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [serving, setServing] = useState<"hot" | "iced">(
    product.servingOptions?.includes("iced") ? "iced" : "hot"
  );
  const { addItem } = useCart();
  const { showToast } = useToast();
  const related = getRelatedProducts(product);

  const total = product.price * quantity;

  function handleAdd() {
    for (let i = 0; i < quantity; i += 1) {
      addItem(product.id);
    }
    showToast(`${product.name} ditambahkan`);
  }

  return (
    <Section size="2">
      <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
        <Link
          href="/katalog"
          style={{ color: "var(--brand-forest)", textDecoration: "none", fontWeight: 600, fontSize: 14 }}
        >
          ← Kembali ke katalog
        </Link>

        <Flex
          direction={{ initial: "column", md: "row" }}
          gap="6"
          mt="5"
          align="start"
        >
          <Box
            style={{
              flex: 1,
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 4.2",
              borderRadius: "32px",
              overflow: "hidden",
            }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </Box>

          <Flex direction="column" gap="4" style={{ flex: 1 }}>
            <Text
              size="1"
              weight="bold"
              style={{
                color: "var(--brand-terracotta-dark)",
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                fontSize: 11,
              }}
            >
              {product.category}
            </Text>
            <Heading
              as="h1"
              style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1 }}
            >
              {product.name}
            </Heading>
            <Text size="5" weight="bold" style={{ color: "var(--brand-muted)" }}>
              {formatPrice(product.price)}
            </Text>
            <Text size="3" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
              {product.description}
            </Text>

            {product.servingOptions && product.servingOptions.length > 1 ? (
              <Flex direction="column" gap="2">
                <Text size="2" weight="bold">
                  Pilihan penyajian
                </Text>
                <ServingToggle value={serving} onChange={setServing} />
              </Flex>
            ) : null}

            <Flex direction="column" gap="2">
              <Text size="2" weight="bold">
                Jumlah
              </Text>
              <QuantityStepper value={quantity} onChange={setQuantity} />
            </Flex>

            <Text size="2" style={{ color: "var(--brand-muted)" }}>
              Total {formatPrice(total)} · Estimasi {product.prepTime}
            </Text>

            <Button
              radius="full"
              size="3"
              onClick={handleAdd}
              style={{ background: "var(--brand-forest)", color: "white", width: "fit-content" }}
            >
              Tambah ke keranjang
            </Button>
          </Flex>
        </Flex>

        {related.length > 0 ? (
          <Flex direction="column" gap="4" mt="8">
            <Heading
              as="h2"
              style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 32, lineHeight: 1 }}
            >
              Rekomendasi lain
            </Heading>
            <ProductGrid>
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </ProductGrid>
          </Flex>
        ) : null}
      </Box>
    </Section>
  );
}
