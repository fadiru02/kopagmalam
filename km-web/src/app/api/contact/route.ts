import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    const errors: Record<string, string[]> = {};
    if (!name) errors.name = ["Nama wajib diisi."];
    if (!email) errors.email = ["Email wajib diisi."];
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = ["Format email tidak valid."];
    if (!subject) errors.subject = ["Subjek wajib diisi."];
    if (!message) errors.message = ["Pesan wajib diisi."];

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ message: "Validasi gagal", errors }, { status: 422 });
    }

    return NextResponse.json({ data: { id: Date.now() } }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Terjadi kesalahan server." }, { status: 500 });
  }
}
