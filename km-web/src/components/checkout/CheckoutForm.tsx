"use client";

import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Callout,
  Flex,
  RadioCards,
  Select,
  Text,
  TextArea,
  TextField,
} from "@radix-ui/themes";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/lib/products";

type PickupMethod = "pickup" | "dine-in";
type PaymentMethod = "qris" | "cash" | "card";

export type CheckoutFormHandle = {
  submit: () => void;
};

export const CheckoutForm = forwardRef<
  CheckoutFormHandle,
  { submitting: boolean; setSubmitting: (value: boolean) => void }
>(function CheckoutForm({ submitting, setSubmitting }, ref) {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [pickup, setPickup] = useState<PickupMethod>("pickup");
  const [payment, setPayment] = useState<PaymentMethod>("qris");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Nama pemesan wajib diisi.";
    if (!whatsapp.trim()) next.whatsapp = "Nomor WhatsApp wajib diisi.";
    else if (!/^[0-9+ ]{8,16}$/.test(whatsapp.trim()))
      next.whatsapp = "Format nomor WhatsApp tidak valid.";
    if (Object.keys(cart).length === 0) next.cart = "Keranjang masih kosong.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

const handleSubmit = useCallback(async () => {
    setServerError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const items = Object.entries(cart).map(([id]) => {
        const product = products.find((p) => p.id === Number(id));
        return {
          product_id: Number(id),
          quantity: cart[Number(id)],
          serving: product?.servingOptions?.[0],
        };
      });

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name.trim(),
          whatsapp: whatsapp.trim(),
          pickup_method: pickup,
          payment_method: payment,
          note: note.trim() || undefined,
          items,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data?.errors) {
          const fieldErrors: Record<string, string> = {};
          Object.entries(data.errors).forEach(([key, value]) => {
            fieldErrors[key] = Array.isArray(value) ? value[0] : String(value);
          });
          setErrors(fieldErrors);
        }
        setServerError(data?.message || "Pesanan gagal diproses.");
        return;
      }

      clearCart();
      router.push(`/pesanan/${data.orderId}`);
    } catch {
      setServerError("Terjadi kesalahan jaringan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }, [cart, clearCart, name, whatsapp, pickup, payment, note, router]);

  useImperativeHandle(ref, () => ({ submit: handleSubmit }), [handleSubmit]);

  return (
    <Flex direction="column" gap="5">
      {serverError ? (
        <Callout.Root color="red">
          <Callout.Text>{serverError}</Callout.Text>
        </Callout.Root>
      ) : null}

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold">
          Nama pemesan
        </Text>
        <TextField.Root
          placeholder="Nama lengkap"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitting}
        />
        {errors.name ? <Text size="1" color="red">{errors.name}</Text> : null}
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold">
          Nomor WhatsApp
        </Text>
        <TextField.Root
          placeholder="08xxxxxxxxxx"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          disabled={submitting}
        />
        {errors.whatsapp ? <Text size="1" color="red">{errors.whatsapp}</Text> : null}
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold">
          Metode pengambilan
        </Text>
        <RadioCards.Root
          value={pickup}
          onValueChange={(value) => setPickup(value as PickupMethod)}
          columns={{ initial: "1", sm: "2" }}
        >
          <RadioCards.Item value="pickup">
            <Flex direction="column" gap="1">
              <Text weight="bold">Ambil di cafe</Text>
              <Text size="1" style={{ color: "var(--brand-muted)" }}>Pesanan diambil di kasir.</Text>
            </Flex>
          </RadioCards.Item>
          <RadioCards.Item value="dine-in">
            <Flex direction="column" gap="1">
              <Text weight="bold">Makan di tempat</Text>
              <Text size="1" style={{ color: "var(--brand-muted)" }}>Diantar ke meja.</Text>
            </Flex>
          </RadioCards.Item>
        </RadioCards.Root>
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold">
          Metode pembayaran
        </Text>
        <Select.Root value={payment} onValueChange={(value) => setPayment(value as PaymentMethod)}>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="qris">QRIS</Select.Item>
            <Select.Item value="cash">Bayar di kasir</Select.Item>
            <Select.Item value="card">Kartu debit/kredit</Select.Item>
          </Select.Content>
        </Select.Root>
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold">
          Catatan (opsional)
        </Text>
        <TextArea
          placeholder="Contoh: less sugar, tanpa es"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          disabled={submitting}
        />
      </Flex>

      {errors.cart ? <Text size="1" color="red">{errors.cart}</Text> : null}
    </Flex>
  );
});
