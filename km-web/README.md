# kopagmalam

Website katalog dan pemesanan untuk cafe **kopagmalam**, dirancang khusus untuk pelanggan. Pengalaman pengguna menggabungkan katalog produk, detail menu, keranjang, checkout, informasi cafe, dan konfirmasi pesanan dalam satu aplikasi React.

Desainnya mengambil pendekatan editorial yang hangat, tenang, dan modern. Tampilan menggunakan fotografi produk, ruang kosong yang lega, warna natural, serta tipografi serif yang ekspresif tanpa gradient, glow, glassmorphism, atau efek visual berlebihan.

## Daftar Isi

- [Gambaran Produk](#gambaran-produk)
- [Fitur](#fitur)
- [Alur Pengguna](#alur-pengguna)
- [Halaman dan Tampilan](#halaman-dan-tampilan)
- [Sistem Desain](#sistem-desain)
- [Tipografi](#tipografi)
- [Palet Warna](#palet-warna)
- [Layout dan Responsivitas](#layout-dan-responsivitas)
- [Komponen UI](#komponen-ui)
- [Fotografi dan Aset](#fotografi-dan-aset)
- [Aksesibilitas](#aksesibilitas)
- [Arsitektur Aplikasi](#arsitektur-aplikasi)
- [Teknologi](#teknologi)
- [Struktur Proyek](#struktur-proyek)
- [Menjalankan Proyek](#menjalankan-proyek)
- [Batasan Saat Ini](#batasan-saat-ini)

## Gambaran Produk

kopagmalam adalah website customer-facing untuk membantu pelanggan:

1. Mengenal cafe dan karakter mereknya.
2. Menjelajahi menu berdasarkan kategori.
3. Mencari produk tertentu.
4. Membuka detail produk.
5. Menentukan jumlah dan pilihan penyajian.
6. Menambahkan produk ke keranjang.
7. Melengkapi informasi pengambilan dan pembayaran.
8. Melihat konfirmasi serta status persiapan pesanan.

Seluruh konten antarmuka menggunakan bahasa Indonesia dengan gaya komunikasi hangat, singkat, dan membumi.

## Fitur

### Navigasi

- Header sticky agar menu utama selalu mudah diakses.
- Navigasi menuju Beranda, Katalog, Tentang Kami, dan Kontak.
- Indikator halaman aktif.
- Tombol keranjang dengan badge jumlah produk.
- Menu mobile yang ringkas di bawah breakpoint tablet.
- Perpindahan tampilan dengan scroll otomatis ke bagian atas halaman.

### Katalog Produk

- Daftar produk kopi, non-kopi, dan pastry.
- Filter kategori:
  - Semua
  - Kopi
  - Non Kopi
  - Pastry
- Pencarian produk berdasarkan nama.
- Badge seperti **Terlaris** dan **Baru**.
- Harga dengan format rupiah Indonesia.
- Tombol cepat untuk menambahkan produk ke keranjang.
- Card produk yang dapat diklik untuk membuka detail lengkap.

### Detail Produk

- Foto produk berukuran besar.
- Nama, kategori, harga, dan deskripsi produk.
- Pilihan penyajian panas atau dingin.
- Pengaturan jumlah produk.
- Perhitungan harga berdasarkan kuantitas.
- Informasi estimasi waktu persiapan.
- Tombol kembali ke katalog.

### Keranjang dan Checkout

- Keranjang berbasis sesi.
- Jumlah item tampil pada badge header.
- Daftar produk beserta kuantitas dan harga.
- Tombol tambah atau kurangi jumlah produk.
- Produk otomatis dihapus saat kuantitas mencapai nol.
- Perhitungan subtotal, biaya layanan, dan total.
- Form nama pemesan.
- Form nomor WhatsApp.
- Pilihan metode pesanan:
  - Ambil di cafe
  - Makan di tempat
- Pilihan metode pembayaran:
  - QRIS
  - Bayar di kasir
  - Kartu debit atau kredit

### Konfirmasi Pesanan

- Ikon konfirmasi sederhana.
- Nomor pesanan dengan prefix `KM`.
- Status **Sedang diracik**.
- Estimasi waktu persiapan 15–25 menit.
- Informasi metode pengambilan.
- Tombol kembali ke beranda.
- Keranjang dikosongkan setelah pengguna menyelesaikan alur.

### Informasi Cafe

- Halaman Tentang Kami.
- Cerita dan positioning merek.
- Statistik singkat tentang cafe.
- Halaman Kontak.
- Alamat, jam buka, email, dan nomor telepon.
- Form kontak untuk pertanyaan atau kolaborasi.
- Tautan media sosial pada footer.

## Alur Pengguna

```text
Beranda
   ↓
Katalog → Filter / Pencarian
   ↓
Detail Produk
   ↓
Tambah ke Keranjang
   ↓
Checkout
   ↓
Konfirmasi Pesanan
```

Pengguna juga dapat menambahkan produk langsung dari card katalog tanpa harus membuka halaman detail.

## Halaman dan Tampilan

### 1. Beranda

Beranda memperkenalkan suasana kopagmalam melalui:

- Hero dua kolom dengan headline editorial.
- Foto kopi dan pastry sebagai fokus visual.
- CTA **Lihat menu** dan **Cerita kami**.
- Informasi rating dan estimasi waktu persiapan.
- Section produk favorit pelanggan.
- Tiga nilai utama:
  - Biji yang jujur
  - Dibuat hari ini
  - Lebih sedikit sampah

### 2. Katalog

Halaman katalog berfungsi sebagai pusat eksplorasi produk:

- Judul besar dan editorial.
- Kolom pencarian.
- Filter kategori berbentuk pill.
- Grid produk responsif.
- Aksi cepat tambah ke keranjang.

### 3. Detail Produk

Tampilan detail memprioritaskan fotografi dan keputusan pembelian. Informasi disusun secara hierarkis dari kategori, nama, harga, deskripsi, pilihan penyajian, kuantitas, hingga CTA.

### 4. Checkout

Checkout menggunakan layout dua kolom pada desktop:

- Kolom kiri berisi detail pelanggan, metode pengambilan, dan pembayaran.
- Kolom kanan berisi ringkasan pesanan dengan latar Forest.

Pada layar kecil, kedua kolom ditumpuk agar form tetap nyaman digunakan.

### 5. Konfirmasi

Tampilan konfirmasi memberikan feedback yang jelas tanpa animasi berlebihan. Pelanggan dapat melihat nomor pesanan, status persiapan, metode pengambilan, dan estimasi waktu.

### 6. Tentang Kami

Halaman ini menjelaskan nilai dan cerita kopagmalam dengan komposisi teks dan fotografi cafe, dilanjutkan statistik singkat untuk membangun kepercayaan.

### 7. Kontak

Halaman kontak menggabungkan:

- Informasi lokasi dan operasional.
- Detail kontak.
- Form pesan dengan visual kontras.

## Sistem Desain

Karakter visual kopagmalam dibangun dari empat prinsip:

| Prinsip | Penerapan |
| --- | --- |
| Kehangatan | Latar krem, warna kayu, material natural, dan copy yang bersahabat |
| Craft | Tipografi editorial, spacing terukur, dan fotografi produk |
| Kejelasan | Navigasi sederhana dan alur pemesanan yang mudah dipahami |
| Ketenangan | Warna terbatas, whitespace luas, dan motion yang halus |

### Aturan Visual Utama

- Menggunakan satu warna dominan pada setiap section.
- Memakai border tipis dan kontras permukaan sebagai pemisah.
- Menghindari bayangan berat.
- Menggunakan radius secara bervariasi sesuai fungsi.
- Tidak menggunakan gradient.
- Tidak menggunakan glow atau neon.
- Tidak menggunakan efek kaca.
- Tidak menggunakan gaya dashboard generik.

Dokumentasi visual lebih detail tersedia di [`DESIGN.md`](./DESIGN.md).

## Tipografi

Font dimuat melalui Google Fonts pada `src/index.css`.

### Instrument Serif

Digunakan untuk elemen yang ekspresif:

- Wordmark `kopagmalam`
- Hero heading
- Judul halaman
- Judul section
- Nama produk
- Angka statistik
- Informasi penting pada konfirmasi

Heading besar memakai line-height rapat sekitar `0.93–1.05`. Gaya italic dapat digunakan secara terbatas untuk memberi aksen emosional.

### DM Sans

Digunakan untuk antarmuka dan konten:

- Body copy
- Navigasi
- Tombol
- Harga
- Label form
- Metadata produk
- Filter dan pencarian
- Informasi checkout

Body copy memakai line-height sekitar `1.6–1.75` agar tetap nyaman dibaca.

### Skala Tipografi

| Peran | Mobile | Desktop |
| --- | ---: | ---: |
| Hero | 56px | 76–88px |
| Judul halaman | 48px | 64–72px |
| Judul section | 36px | 48px |
| Judul card | 24px | 24px |
| Body | 16px | 16–18px |
| Label antarmuka | 12–14px | 12–14px |
| Eyebrow | 11px | 11px |

Eyebrow menggunakan huruf kapital, bobot bold, dan letter spacing sekitar `0.18–0.22em`.

## Palet Warna

| Nama | Hex | Penggunaan |
| --- | --- | --- |
| Canvas | `#F7F2E9` | Latar utama, tombol terang, dan whitespace hangat |
| Ink | `#201C18` | Teks utama dan detail dengan kontras tinggi |
| Forest | `#25382B` | Tombol utama, section gelap, dan ikon brand |
| Forest Dark | `#17251C` | Hover tombol utama |
| Terracotta | `#B65535` | Aksen editorial, badge, dan detail pilihan |
| Terracotta Dark | `#9A4F32` | Eyebrow dan label aksen |
| Oat | `#DED5C8` | Placeholder foto dan permukaan sekunder |
| Linen | `#D8CBB8` | Permukaan pendukung yang hangat |
| Muted Text | `#665F56` | Teks sekunder dan deskripsi |

### Aturan Pewarnaan

- Forest menjadi warna aksi utama di atas Canvas.
- Canvas menjadi warna aksi utama di atas Forest.
- Terracotta hanya digunakan sebagai aksen, bukan background besar.
- Divider menggunakan Ink atau putih dengan opacity sekitar 10–20%.
- Teks utama menggunakan Ink.
- Deskripsi dan metadata menggunakan Muted Text.
- State focus menggunakan outline Terracotta.

## Layout dan Responsivitas

### Container

- Lebar maksimum: `1240px`
- Padding horizontal desktop: `32px`
- Padding horizontal mobile: `20px`

### Spacing

- Padding vertikal section mobile: `56–64px`
- Padding vertikal section desktop: `80–96px`
- Jarak layout utama: `40–64px`
- Gap grid card: `20px` horizontal dan maksimal `40px` vertikal

### Breakpoint Behavior

| Area | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Navigasi | Menu compact | Menu desktop mulai tampil | Navigasi lengkap |
| Hero | Satu kolom | Satu kolom lebar | Dua kolom |
| Katalog | 1 kolom | 2 kolom | 3 kolom |
| Checkout | Form dan summary ditumpuk | Ditumpuk | Dua kolom |
| Statistik | 1 kolom | 3 kolom | 3 kolom |
| Filter | Scroll horizontal | Baris horizontal | Baris horizontal |

Desain tetap dapat digunakan mulai dari lebar layar `320px`.

## Komponen UI

### Header

- Tinggi sekitar `74px`.
- Posisi sticky.
- Background Canvas dengan opacity ringan.
- Border bawah yang halus.
- Wordmark di kiri.
- Navigasi di tengah.
- Keranjang di kanan.

### Tombol Utama

- Background Forest.
- Teks putih.
- Bentuk pill.
- Label 14px bold.
- Dapat menggunakan ikon panah.
- Hover mengubah warna ke Forest Dark dan bergerak naik 1px.

### Tombol Sekunder

- Tampilan berupa teks.
- Menggunakan underline atau border bawah.
- Dipakai untuk aksi dengan prioritas lebih rendah.

### Product Card

- Foto menjadi elemen dominan.
- Rasio gambar mendekati `4:3.55`.
- Badge berada di atas foto.
- Kategori menggunakan eyebrow Terracotta.
- Nama produk menggunakan Instrument Serif.
- Harga menggunakan DM Sans dengan Muted Text.
- Tombol tambah berbentuk lingkaran.
- Hover memperbesar gambar secara halus sampai sekitar `1.035`.

### Form

- Label uppercase berukuran 11–12px.
- Input menggunakan border tipis.
- Background transparan atau sedikit tinted.
- Focus state memakai outline Terracotta.
- Placeholder dibuat lebih redup tetapi tetap terbaca.

### Ringkasan Pesanan

- Background Forest.
- Teks Canvas.
- Setiap produk dipisahkan border putih transparan.
- Total dibuat lebih dominan daripada subtotal.
- Tombol submit menggunakan Canvas dengan teks Forest.

### Bentuk dan Radius

| Elemen | Radius |
| --- | --- |
| Tombol, filter, badge | Full pill |
| Input dan grup kecil | 12–16px |
| Card dan ringkasan | Sekitar 24px |
| Foto besar dan hero | 32–48px |

Hero menggunakan radius asimetris untuk memberi karakter editorial.

## Fotografi dan Aset

Arah fotografi:

- Cahaya natural yang hangat.
- Material kayu, keramik, linen, kopi, dan pastry.
- Komposisi tenang dan tidak terlalu ramai.
- Warna realistis dan tidak terlalu jenuh.
- Tidak menampilkan brand pihak ketiga.
- Tidak menggunakan render produk mengambang.
- Tidak menanamkan teks di dalam gambar.

Aset utama tersimpan pada:

```text
public/images/kopi-senja-hero.png
```

Beberapa gambar produk dan suasana cafe menggunakan gambar eksternal dari Unsplash. Semua gambar ditampilkan menggunakan `object-cover` dengan rasio yang ditentukan oleh layout.

## Motion

Motion digunakan sebagai feedback, bukan dekorasi:

- Transisi warna sekitar 150–200ms.
- Scale foto produk maksimal sekitar `1.035`.
- Lift tombol utama sebesar 1px.
- Scroll halus saat berpindah tampilan.

Tidak digunakan:

- Animasi berulang.
- Parallax besar.
- Tombol memantul.
- Gradient bergerak.
- Glow pulse.

## Aksesibilitas

- Tombol ikon memiliki `aria-label`.
- Gambar penting memiliki teks alternatif.
- Focus keyboard menggunakan outline Terracotta.
- Target sentuh dipertahankan sekitar 40–48px.
- Selection state tidak hanya ditunjukkan melalui warna.
- Teks utama dan kontrol menggunakan warna dengan kontras jelas.
- Struktur heading dijaga pada setiap tampilan.

## Arsitektur Aplikasi

Aplikasi dibuat sebagai single-page React tanpa routing library.

### Navigasi Tampilan

Tampilan aktif disimpan dalam union type:

```ts
type Page =
  | 'home'
  | 'catalog'
  | 'about'
  | 'contact'
  | 'detail'
  | 'checkout'
  | 'success'
```

Fungsi `navigate()` mengubah halaman aktif, menutup menu mobile, dan mengembalikan posisi scroll ke atas.

### Data Produk

Produk disimpan sebagai data statis di `src/App.tsx` dengan struktur:

```ts
type Product = {
  id: number
  name: string
  category: 'Kopi' | 'Non Kopi' | 'Pastry'
  price: number
  description: string
  image: string
  badge?: string
}
```

Harga disimpan sebagai integer rupiah dan diformat menggunakan locale `id-ID`.

### State Keranjang

Keranjang menggunakan bentuk:

```ts
Record<productId, quantity>
```

State hanya aktif selama aplikasi dibuka dan tidak disimpan ke database atau local storage.

### Komponen Utama

- `App` — state halaman, data produk, navigasi, dan cart.
- `ProductCard` — tampilan produk yang dapat digunakan pada homepage dan katalog.
- `Checkout` — form pelanggan serta ringkasan pesanan.
- `Field` — input form yang dapat digunakan pada surface terang atau gelap.
- `ArrowIcon`, `BagIcon`, `SearchIcon`, `PlusIcon` — ikon SVG ringan tanpa dependency tambahan.

## Teknologi

| Teknologi | Versi / Peran |
| --- | --- |
| React | 19, antarmuka dan state |
| React DOM | 19, rendering aplikasi |
| TypeScript | 5.7, type safety |
| Vite | 8, development dan build |
| Tailwind CSS | 4, styling utility-first |
| `@tailwindcss/vite` | Integrasi Tailwind dengan Vite |
| oxfmt | Formatting |

Tidak ada library komponen, router, state manager eksternal, atau library ikon tambahan.

## Struktur Proyek

```text
.
├── public/
│   └── images/
│       └── kopi-senja-hero.png
├── src/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── AGENTS.md
├── DESIGN.md
├── README.md
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts
```

## Menjalankan Proyek

### Persyaratan

- Node.js sesuai versi pada `.mise.toml`
- pnpm

### Instalasi

```bash
pnpm install
```

### Development

```bash
pnpm run dev
```

Di lingkungan Figma Make, development server sudah berjalan otomatis sehingga tidak perlu dijalankan kembali.

### Build Production

```bash
pnpm run build
```

### Preview Build

```bash
pnpm run preview
```

### Formatting

```bash
pnpm run format
```

## Batasan Saat Ini

Proyek ini merupakan implementasi frontend. Beberapa hal berikut belum terhubung ke layanan nyata:

- Tidak ada backend atau database.
- Tidak ada akun pelanggan atau autentikasi.
- Produk dan harga masih berupa data statis.
- Keranjang tidak tersimpan setelah sesi berakhir.
- Pesanan tidak dikirim ke sistem cafe.
- Pembayaran belum terhubung ke payment gateway.
- Form kontak belum mengirimkan pesan.
- Nomor pesanan masih berupa contoh.
- Navigasi tidak memiliki URL berbeda untuk setiap halaman.

Jika fitur produksi diperlukan, tambahkan backend, penyimpanan pesanan, payment gateway, validasi form, dan routing URL tanpa mengubah prinsip visual yang dijelaskan di `DESIGN.md`.
