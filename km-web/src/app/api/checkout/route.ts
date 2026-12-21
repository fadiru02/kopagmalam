import { NextResponse } from "next/server";
import { products } from "@/lib/products";
import type { PaymentMethod, PickupMethod } from "@/lib/types";

type CheckoutItem = {
  product_id: number;
  quantity: number;
  serving?: "hot" | "iced";
};

const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000/api/v1";

function generateOrderId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KM-${num}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.customer_name ?? "").trim();
    const whatsapp = String(body?.whatsapp ?? "").trim();
    const pickupMethod = body?.pickup_method as PickupMethod;
    const paymentMethod = body?.payment_method as PaymentMethod;
    const note = body?.note ? String(body.note).trim() : undefined;
    const items = Array.isArray(body?.items) ? (body.items as CheckoutItem[]) : [];

    const errors: Record<string, string[]> = {};
    if (!name) errors.customer_name = ["Nama pemesan wajib diisi."];
    if (!whatsapp) errors.whatsapp = ["Nomor WhatsApp wajib diisi."];
    else if (!/^[0-9+ ]{8,16}$/.test(whatsapp)) errors.whatsapp = ["Format nomor WhatsApp tidak valid."];
    if (!["pickup", "dine-in"].includes(pickupMethod)) errors.pickup_method = ["Metode pengambilan tidak valid."];
    if (!["qris", "cash", "card"].includes(paymentMethod)) errors.payment_method = ["Metode pembayaran tidak valid."];
    if (items.length === 0) errors.items = ["Keranjang masih kosong."];

    const validatedItems = items.map((item) => {
      const product = products.find((p) => p.id === Number(item?.product_id));
      const quantity = Number(item?.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        errors.items = errors.items || ["Item tidak valid."];
      }
      return { product, quantity };
    });

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ message: "Validasi gagal", errors }, { status: 422 });
    }

    // Try backend first
    try {
      const backendResponse = await fetch(`${BACKEND_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          whatsapp,
          pickup_method: pickupMethod,
          payment_method: paymentMethod,
          note,
          items,
        }),
      });

      const backendData = await backendResponse.json();
      if (backendResponse.ok && backendData?.data?.order_code) {
        return NextResponse.json({
          orderId: backendData.data.order_code,
          status: backendData.data.status,
          subtotal: backendData.data.subtotal,
          serviceFee: backendData.data.service_fee,
          total: backendData.data.total,
        });
      }
      if (backendResponse.status === 422 && backendData?.errors) {
        return NextResponse.json(
          { message: backendData.message || "Validasi gagal", errors: backendData.errors },
          { status: 422 }
        );
      }
    } catch {
      // fallback to local generation
    }

    const subtotal = validatedItems.reduce(
      (sum, item) => sum + (item.product!.price * item.quantity),
      0
    );
    const serviceFee = 2000;
    const total = subtotal + serviceFee;

    const orderId = generateOrderId();

    return NextResponse.json({
      orderId,
      status: "Sedang diracik",
      subtotal,
      serviceFee,
      total,
    });
  } catch {
    return NextResponse.json({ message: "Terjadi kesalahan server." }, { status: 500 });
  }
}
