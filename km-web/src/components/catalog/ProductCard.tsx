"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge, Box, Card, Flex, IconButton, Inset, Text } from "@radix-ui/themes";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  return (
    <Card
      style={{
        borderRadius: 24,
        overflow: "hidden",
        border: "1px solid var(--border-subtle)",
        background: "white",
      }}
    >
      <Inset side="top" clip="padding-box">
        <Box style={{ position: "relative", aspectRatio: "4 / 3.55", overflow: "hidden" }}>
          <Link href={`/katalog/${product.slug}`} aria-label={product.name}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover", transition: "transform 200ms ease" }}
              className="product-image"
            />
          </Link>
          {product.badge ? (
            <Badge
              variant="solid"
              color="brown"
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                borderRadius: 999,
              }}
            >
              {product.badge}
            </Badge>
          ) : null}
        </Box>
      </Inset>

      <Flex direction="column" gap="2" p="4">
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
        <Link
          href={`/katalog/${product.slug}`}
          style={{ textDecoration: "none", color: "var(--brand-ink)" }}
        >
          <Text
            as="p"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: 24,
              lineHeight: 1.1,
            }}
          >
            {product.name}
          </Text>
        </Link>
        <Text size="2" style={{ color: "var(--brand-muted)" }}>
          {formatPrice(product.price)}
        </Text>

        <Flex justify="end" mt="2">
          <IconButton
            radius="full"
            aria-label={`Tambah ${product.name} ke keranjang`}
            onClick={() => {
              addItem(product.id);
              showToast(`${product.name} ditambahkan`);
            }}
            style={{ background: "var(--brand-forest)", color: "white" }}
          >
            <PlusIcon />
          </IconButton>
        </Flex>
      </Flex>
    </Card>
  );
}
