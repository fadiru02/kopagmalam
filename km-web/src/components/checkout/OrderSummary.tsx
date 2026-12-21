"use client";

import React from "react";

import Link from "next/link";
import Image from "next/image";
import { Box, Button, Flex, Text } from "@radix-ui/themes";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/format";

export function OrderSummary({
  submitting,
  formRef,
}: {
  submitting: boolean;
  formRef: React.RefObject<{ submit: () => void } | null>;
}) {
  const { cart } = useCart();
  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === Number(id));
      return product ? { product, quantity: qty } : null;
    })
    .filter(Boolean) as { product: (typeof products)[number]; quantity: number }[];

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const serviceFee = items.length ? 2000 : 0;
  const total = subtotal + serviceFee;

  return (
    <Box
      style={{
        background: "var(--brand-forest)",
        color: "var(--brand-canvas)",
        borderRadius: 24,
        padding: 24,
        position: "sticky",
        top: 96,
      }}
    >
      <Text
        as="p"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 24, lineHeight: 1, marginBottom: 16 }}
      >
        Ringkasan pesanan
      </Text>

      <Flex direction="column" gap="3">
        {items.length === 0 ? (
          <Text size="2" style={{ color: "rgb(247 242 233 / 75%)" }}>
            Keranjang masih kosong.
          </Text>
        ) : (
          items.map((item) => (
            <Flex key={item.product.id} align="center" gap="3">
              <Box style={{ position: "relative", width: 44, height: 44, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                <Image src={item.product.image} alt={item.product.name} fill sizes="44px" style={{ objectFit: "cover" }} />
              </Box>
              <Flex direction="column" style={{ flex: 1 }}>
                <Text size="2" weight="bold">
                  {item.product.name}
                </Text>
                <Text size="1" style={{ color: "rgb(247 242 233 / 70%)" }}>
                  {item.quantity} x {formatPrice(item.product.price)}
                </Text>
              </Flex>
              <Text size="2" weight="bold">
                {formatPrice(item.product.price * item.quantity)}
              </Text>
            </Flex>
          ))
        )}

        <Box style={{ borderTop: "1px solid var(--border-inverse)", paddingTop: 12, marginTop: 8 }}>
          <Flex justify="between" mb="1">
            <Text size="2" style={{ color: "rgb(247 242 233 / 80%)" }}>Subtotal</Text>
            <Text size="2">{formatPrice(subtotal)}</Text>
          </Flex>
          <Flex justify="between" mb="2">
            <Text size="2" style={{ color: "rgb(247 242 233 / 80%)" }}>Biaya layanan</Text>
            <Text size="2">{formatPrice(serviceFee)}</Text>
          </Flex>
          <Flex justify="between" align="center">
            <Text size="3" weight="bold">Total</Text>
            <Text size="5" weight="bold" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
              {formatPrice(total)}
            </Text>
          </Flex>
        </Box>

        <Button
          radius="full"
          size="3"
          onClick={() => formRef.current?.submit()}
          disabled={submitting || items.length === 0}
          style={{ background: "var(--brand-canvas)", color: "var(--brand-forest)", marginTop: 12, width: "100%" }}
        >
          {submitting ? "Memproses..." : "Konfirmasi pesanan"}
        </Button>

        <Link
          href="/katalog"
          style={{ color: "rgb(247 242 233 / 80%)", fontSize: 13, textDecoration: "underline", textAlign: "center" }}
        >
          Lanjut belanja
        </Link>
      </Flex>
    </Box>
  );
}
