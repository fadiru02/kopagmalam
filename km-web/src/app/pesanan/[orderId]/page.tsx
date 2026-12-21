"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Box, Button, Callout, Flex, Heading, Text } from "@radix-ui/themes";

type OrderStatus = {
  order_code: string;
  status: string;
  subtotal?: number;
  service_fee?: number;
  total?: number;
  paid_amount?: number;
  change_amount?: number;
  pickup_method?: string;
  payment_method?: string;
  created_at?: string;
};

const statusLabel: Record<string, string> = {
  pending: "Menunggu pembayaran",
  paid: "Lunas",
  processing: "Sedang diracik",
  completed: "Selesai",
  cancelled: "Dibatalkan",
  refunded: "Dikembalikan",
};

export default function OrderSuccessPage() {
  const params = useParams<{ orderId: string }>();
  const orderId = params?.orderId || "";
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    let active = true;

    async function fetchOrder() {
      try {
        const response = await fetch(`/api/orders/${orderId}`);
        if (!response.ok) throw new Error("not found");
        const data = await response.json();
        if (active) setOrder(data?.data || data);
      } catch {
        // keep fallback
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOrder();
    const timer = setInterval(fetchOrder, 8000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [orderId]);

  const status = order?.status || "Sedang diracik";
  const label = statusLabel[status] || status;

  return (
    <Flex direction="column" align="center" justify="center" gap="5" style={{ minHeight: "70vh", padding: 20 }}>
      <Box
        style={{
          width: 72,
          height: 72,
          borderRadius: 999,
          background: "var(--brand-forest)",
          color: "white",
          display: "grid",
          placeItems: "center",
          fontSize: 36,
        }}
      >
        ✓
      </Box>
      <Heading
        as="h1"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 48, lineHeight: 1, textAlign: "center" }}
      >
        Pesanan diterima
      </Heading>
      <Text size="3" style={{ color: "var(--brand-muted)", textAlign: "center", maxWidth: 420 }}>
        Terima kasih. Pesanan Anda sedang kami siapkan.
      </Text>

      <Box
        style={{
          border: "1px solid var(--border-default)",
          borderRadius: 24,
          padding: 24,
          width: "100%",
          maxWidth: 420,
          background: "white",
        }}
      >
        <Flex direction="column" gap="2">
          <Flex justify="between">
            <Text size="2" style={{ color: "var(--brand-muted)" }}>Nomor pesanan</Text>
            <Text size="2" weight="bold">{orderId}</Text>
          </Flex>
          <Flex justify="between">
            <Text size="2" style={{ color: "var(--brand-muted)" }}>Status</Text>
            <Text size="2" weight="bold">{loading ? "Memuat..." : label}</Text>
          </Flex>
          {order?.total ? (
            <Flex justify="between">
              <Text size="2" style={{ color: "var(--brand-muted)" }}>Total</Text>
              <Text size="2" weight="bold">Rp {order.total.toLocaleString("id-ID")}</Text>
            </Flex>
          ) : null}
          {order?.pickup_method ? (
            <Flex justify="between">
              <Text size="2" style={{ color: "var(--brand-muted)" }}>Metode</Text>
              <Text size="2" weight="bold">{order.pickup_method === "dine-in" ? "Makan di tempat" : "Ambil di cafe"}</Text>
            </Flex>
          ) : null}
        </Flex>
      </Box>

      <Callout.Root>
        <Callout.Text>Status diperbarui otomatis. Simpan nomor pesanan untuk ditunjukkan ke kasir.</Callout.Text>
      </Callout.Root>

      <Button asChild radius="full" style={{ background: "var(--brand-forest)", color: "white" }}>
        <Link href="/">Kembali ke beranda</Link>
      </Button>
    </Flex>
  );
}
