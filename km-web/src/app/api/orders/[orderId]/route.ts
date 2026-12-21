import { NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000/api/v1";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  try {
    const response = await fetch(`${BACKEND_URL}/orders/${orderId}`, {
      headers: { Accept: "application/json" },
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ message: data?.message || "Pesanan tidak ditemukan." }, { status: response.status });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: "Terjadi kesalahan server." }, { status: 500 });
  }
}
