# kopagmalam — Design System untuk Next.js + Radix UI Themes

Dokumen ini adalah sumber acuan desain dan implementasi antarmuka **kopagmalam** menggunakan:

- Next.js App Router
- TypeScript
- Radix UI Themes
- Radix UI Primitives bila komponen tidak tersedia di Themes
- `next/font` untuk tipografi
- CSS Modules atau global CSS untuk token brand dan penyesuaian visual

Tujuan utamanya adalah menjaga tampilan kopagmalam tetap hangat, editorial, mudah digunakan, dan konsisten tanpa melawan pola bawaan Radix.

## 1. Prinsip Desain

kopagmalam adalah cafe lingkungan yang terasa hangat, tenang, dan dibuat dengan perhatian. Pengalaman digitalnya harus terasa seperti masuk ke ruang cafe yang nyaman, bukan seperti membuka dashboard bisnis.

| Prinsip | Penerapan |
| --- | --- |
| Kehangatan | Warna krem, hijau gelap, material natural, dan bahasa yang ramah |
| Craft | Tipografi editorial, detail produk, dan fotografi yang jujur |
| Kejelasan | Navigasi sederhana dan alur pemesanan yang langsung |
| Ketenangan | Whitespace luas, warna terbatas, serta motion yang halus |
| Aksesibilitas | Semantik HTML dan behavior keyboard dari Radix dipertahankan |

### Hindari

- Gradient
- Glow dan neon
- Glassmorphism
- Bayangan berat
- Warna aksen yang terlalu banyak
- Card dashboard generik
- Dekorasi tanpa fungsi
- Animasi terus-menerus
- Mengganti behavior aksesibel Radix dengan implementasi manual

## 2. Fondasi Brand

### Wordmark

Tulis nama brand sebagai **kopagmalam** dalam lowercase.

- Benar: `kopagmalam`
- Hindari: `Kopagmalam`
- Hindari: `KOPAGMALAM`
- Jangan menambahkan titik pada wordmark

### Bahasa dan Tone

Konten pelanggan menggunakan bahasa Indonesia dengan karakter:

- Hangat dan langsung
- Singkat tetapi tidak kaku
- Sensorial saat menjelaskan produk
- Membantu pelanggan mengambil keputusan
- Tidak menggunakan klaim berlebihan

Contoh:

> Kopi pilihan, pastry hangat, dan ruang kecil untuk pulang sejenak dari hari yang ramai.

Konvensi konten:

- Harga: `Rp 28.000`
- Waktu: `07.00–21.00`
- Nomor pesanan: `#KM-2408`
- Status: `Sedang diracik`

## 3. Arsitektur Next.js

Gunakan App Router dan pisahkan komponen berdasarkan tanggung jawab.

```text
app/
├── layout.tsx
├── globals.css
├── page.tsx
├── katalog/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
├── checkout/
│   └── page.tsx
├── pesanan/
│   └── [orderId]/
│       └── page.tsx
├── tentang/
│   └── page.tsx
└── kontak/
    └── page.tsx
components/
├── brand/
├── catalog/
├── checkout/
├── layout/
└── ui/
lib/
├── format.ts
├── products.ts
└── types.ts
```

### Server dan Client Components

Gunakan Server Components sebagai default.

Server Components cocok untuk:

- Layout
- Header dan footer statis
- Daftar produk hasil fetch
- Detail produk
- Konten Tentang Kami
- Metadata halaman

Tambahkan `'use client'` hanya pada bagian yang membutuhkan:

- State keranjang
- Search input interaktif
- Filter kategori tanpa navigasi server
- Quantity stepper
- Dialog atau drawer
- Form dengan state client
- Toast

Jangan menjadikan seluruh halaman Client Component hanya karena satu kontrol bersifat interaktif. Pindahkan interaksi ke komponen kecil di batas terendah.

### Routing

Gunakan URL nyata:

| Halaman | Route |
| --- | --- |
| Beranda | `/` |
| Katalog | `/katalog` |
| Detail produk | `/katalog/[slug]` |
| Checkout | `/checkout` |
| Status pesanan | `/pesanan/[orderId]` |
| Tentang Kami | `/tentang` |
| Kontak | `/kontak` |

Gunakan `next/link` untuk navigasi internal dan `useRouter` hanya untuk navigasi programatik setelah interaksi.

### Image dan Metadata

- Gunakan `next/image` untuk foto produk dan cafe.
- Tetapkan `width` serta `height`, atau gunakan `fill` di dalam container berukuran pasti.
- Berikan `sizes` yang sesuai grid responsif.
- Gunakan metadata per halaman melalui Metadata API.
- Detail produk harus memiliki judul dan deskripsi yang berasal dari data produk.

## 4. Instalasi Radix UI Themes

Paket utama:

```bash
pnpm add @radix-ui/themes
```

Impor stylesheet Radix pada root layout sebelum stylesheet aplikasi:

```tsx
import '@radix-ui/themes/styles.css'
import './globals.css'
```

Pasang `Theme` satu kali pada root:

```tsx
import { Theme } from '@radix-ui/themes'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body>
        <Theme
          appearance="light"
          accentColor="brown"
          grayColor="sand"
          panelBackground="solid"
          radius="large"
          scaling="100%"
        >
          {children}
        </Theme>
      </body>
    </html>
  )
}
```

### Aturan Theme

- Gunakan `appearance="light"` sebagai tampilan utama.
- Gunakan `grayColor="sand"` agar neutral Radix terasa hangat.
- Gunakan `accentColor="brown"` sebagai fallback komponen Radix.
- Gunakan `panelBackground="solid"`; jangan memakai panel transparan bergaya kaca.
- Gunakan `radius="large"` sebagai baseline, lalu sesuaikan komponen hero atau pill melalui class.
- Jangan menambahkan dark mode sebelum ada kebutuhan produk yang jelas.

Token brand tetap menjadi sumber warna utama. Theme props memberi baseline behavior dan warna komponen Radix, bukan menggantikan identitas visual kopagmalam.

## 5. Token Warna

Definisikan token brand di `app/globals.css`.

```css
:root {
  --brand-canvas: #f7f2e9;
  --brand-ink: #201c18;
  --brand-forest: #25382b;
  --brand-forest-dark: #17251c;
  --brand-terracotta: #b65535;
  --brand-terracotta-dark: #9a4f32;
  --brand-oat: #ded5c8;
  --brand-linen: #d8cbb8;
  --brand-muted: #665f56;

  --border-subtle: rgb(32 28 24 / 12%);
  --border-default: rgb(32 28 24 / 20%);
  --border-inverse: rgb(255 255 255 / 16%);

  --page-max-width: 1240px;
  --checkout-max-width: 1120px;
}
```

### Palet Brand

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| Canvas | `#F7F2E9` | Background utama dan tombol terang |
| Ink | `#201C18` | Teks utama dan ikon |
| Forest | `#25382B` | Primary action dan section gelap |
| Forest Dark | `#17251C` | Hover primary action |
| Terracotta | `#B65535` | Aksen, badge, dan focus ring |
| Terracotta Dark | `#9A4F32` | Eyebrow dan metadata aksen |
| Oat | `#DED5C8` | Placeholder dan surface sekunder |
| Linen | `#D8CBB8` | Surface pendukung |
| Muted | `#665F56` | Body sekunder dan metadata |

### Aturan Penggunaan

- Background halaman menggunakan Canvas.
- Teks utama menggunakan Ink.
- Tombol utama menggunakan Forest.
- Tombol utama di atas Forest menggunakan Canvas.
- Terracotta hanya menjadi aksen, bukan background section besar.
- Divider menggunakan Ink atau putih dengan opacity `10–20%`.
- Gunakan warna semantik Radix untuk feedback error atau success bila diperlukan, tetapi jangan menjadikannya warna brand.
- Jangan mengubah token internal Radix secara global jika class atau token brand sudah cukup.

## 6. Tipografi dengan `next/font`

Gunakan `next/font/google` agar font dimuat dan dioptimalkan oleh Next.js.

```tsx
import { DM_Sans, Instrument_Serif } from 'next/font/google'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
})
```

Terapkan variable font pada `<body>`:

```tsx
<body className={`${sans.variable} ${display.variable}`}>
```

### Instrument Serif

Gunakan untuk:

- Wordmark
- Hero
- Judul halaman
- Judul section
- Nama produk
- Angka statistik
- Pesan konfirmasi

Aturan:

- Line-height heading besar `0.93–1.05`
- Tracking sedikit rapat pada hero
- Italic hanya untuk aksen emosional
- Jangan digunakan untuk body atau form

### DM Sans

Gunakan untuk:

- Body copy
- Navigasi
- Tombol
- Harga
- Label form
- Filter
- Input
- Metadata produk
- Informasi checkout

Gunakan DM Sans sebagai `--default-font-family` pada Radix Theme agar komponen Radix konsisten dengan body.

### Skala Tipografi

| Peran | Mobile | Desktop | Font |
| --- | ---: | ---: | --- |
| Hero | 56px | 76–88px | Instrument Serif |
| Judul halaman | 48px | 64–72px | Instrument Serif |
| Judul section | 36px | 48px | Instrument Serif |
| Judul card | 24px | 24px | Instrument Serif |
| Harga utama | 24px | 24px | DM Sans Bold |
| Body besar | 16px | 18px | DM Sans |
| Body | 16px | 16px | DM Sans |
| Tombol / navigasi | 14px | 14px | DM Sans Bold |
| Label | 12–14px | 12–14px | DM Sans Bold |
| Eyebrow | 11px | 11px | DM Sans Bold |

### Radix Typography

Gunakan komponen berikut bila sesuai:

- `Heading` untuk heading semantik
- `Text` untuk body dan metadata
- `Strong` untuk emphasis
- `Em` untuk penekanan editorial

Gunakan prop `as` agar elemen HTML tetap semantik. Tambahkan class display font pada heading editorial karena font tersebut bukan font default Theme.

## 7. Layout dengan Radix Themes

Utamakan primitive layout Radix:

- `Box`
- `Container`
- `Section`
- `Flex`
- `Grid`
- `Inset`

Gunakan CSS Grid atau CSS Modules jika layout editorial membutuhkan komposisi yang tidak praktis melalui props Radix.

### Container

- Lebar maksimum utama: `1240px`
- Lebar maksimum checkout: `1120px`
- Padding mobile: `20px`
- Padding desktop: `32px`
- Lebar minimum yang didukung: `320px`

Radix `Container` tetap perlu dibungkus atau diberi class agar mengikuti max-width brand.

### Ritme

| Penggunaan | Mobile | Desktop |
| --- | ---: | ---: |
| Padding vertikal section | 56–64px | 80–96px |
| Jarak layout utama | 40px | 40–64px |
| Gap grid horizontal | 20px | 20px |
| Gap grid vertikal | 32–40px | 40px |

Gunakan skala spacing Radix untuk jarak kecil dan menengah. Gunakan custom property atau class untuk jarak editorial besar yang tidak tersedia secara tepat.

## 8. Radius, Border, dan Elevation

| Elemen | Bentuk |
| --- | --- |
| Tombol utama | Pill |
| Filter dan badge | Pill |
| Input | 12–16px |
| Product card | Sekitar 24px |
| Order summary | Sekitar 24px |
| Hero image | 32–48px, boleh asimetris |

### Aturan

- Gunakan `radius="full"` pada tombol pill.
- Gunakan radius Radix baseline untuk input dan panel.
- Gunakan custom class hanya untuk radius besar atau asimetris.
- Gunakan border sebelum shadow.
- Jika shadow diperlukan untuk overlay, gunakan level terendah yang masih jelas.
- Dialog dan popover boleh memakai shadow bawaan Radix.
- Card konten biasa tidak memakai shadow berat.

## 9. Pemetaan Komponen Radix

| Kebutuhan | Radix UI Themes | Catatan |
| --- | --- | --- |
| Layout | `Box`, `Flex`, `Grid`, `Container`, `Section` | Gunakan CSS Grid untuk layout editorial kompleks |
| Heading dan body | `Heading`, `Text`, `Strong`, `Em` | Tambahkan class Instrument Serif pada heading |
| Tombol | `Button`, `IconButton` | Primary brand memerlukan class Forest |
| Badge produk | `Badge` | Gunakan high contrast dan class Terracotta |
| Product surface | `Card`, `Inset` | Foto dapat menggunakan `Inset` |
| Input pencarian | `TextField.Root` | Ikon melalui `TextField.Slot` |
| Form umum | `TextField`, `TextArea`, `Select` | Label tetap elemen semantik |
| Filter | `SegmentedControl` atau `Tabs` | Gunakan sesuai behavior navigasi |
| Quantity | `IconButton` + `Text` | Jangan gunakan input tanpa label |
| Metode pengambilan | `RadioCards` | Pilihan tunggal dengan deskripsi |
| Pembayaran | `Select.Root` | Trigger harus memiliki label |
| Keranjang mobile | `Dialog` | Dapat dibuat seperti drawer dengan CSS |
| Menu mobile | `DropdownMenu` atau `Dialog` | Pilih berdasarkan jumlah konten |
| Konfirmasi hapus | `AlertDialog` | Hanya jika aksi bersifat destruktif |
| Pesan ringan | `Callout` | Untuk informasi, error, atau peringatan |
| Status loading | `Skeleton`, `Spinner` | Hanya ketika memang ada proses async |
| Feedback aksi | `Toast` primitive | Untuk “ditambahkan ke keranjang” |

Jangan membungkus setiap komponen Radix ke dalam abstraction baru. Buat wrapper hanya jika:

- Styling brand dipakai berulang.
- API perlu disederhanakan secara nyata.
- Behavior yang sama muncul pada beberapa flow.

## 10. Spesifikasi Komponen

### Header

- Tinggi sekitar `74px`.
- Sticky di bagian atas.
- Background Canvas dengan opacity tinggi.
- Backdrop blur hanya secukupnya untuk keterbacaan.
- Border bawah halus.
- Wordmark di kiri.
- Navigasi di tengah pada desktop.
- Keranjang di kanan.

Implementasi:

- `Flex` untuk baris utama.
- `IconButton` untuk keranjang.
- `Badge` kecil untuk jumlah item.
- `Dialog` atau `DropdownMenu` untuk menu mobile.
- `Link` dari Next.js untuk navigasi.

### Tombol Utama

Gunakan Radix `Button` dengan:

- `radius="full"`
- Ukuran minimum tinggi 44px
- Background Forest melalui class brand
- Teks putih
- Hover Forest Dark
- Opsional ikon panah

Motion:

- Transisi `150–200ms`
- Lift maksimal 1px
- Tidak ada glow

### Tombol Sekunder

Gunakan:

- `Button variant="ghost"` untuk aksi sekunder berbentuk kontrol, atau
- `Link` dengan underline tipis untuk navigasi sekunder.

Jangan memakai button abu-abu jika link sudah cukup jelas.

### Product Card

Struktur:

1. Foto produk
2. Badge opsional
3. Kategori
4. Nama produk
5. Harga
6. Tombol tambah

Implementasi:

- `Card` sebagai container semantik.
- `Inset` untuk gambar bila struktur mendukung.
- `Badge` untuk Terlaris atau Baru.
- `IconButton` untuk tambah.
- `next/image` untuk foto.

Visual:

- Rasio foto mendekati `4:3.55`.
- Nama memakai Instrument Serif.
- Harga memakai Muted.
- Hover scale foto maksimal `1.035`.
- Jangan mengangkat seluruh card dengan shadow.

### Search

Gunakan `TextField.Root`:

- Search icon pada `TextField.Slot`.
- Placeholder `Cari menu...`.
- Label yang dapat diakses, meskipun visualnya disembunyikan.
- Hasil dapat diperbarui melalui query URL atau state client.

Jika search memengaruhi URL, gunakan `searchParams` agar hasil dapat dibagikan dan navigasi browser tetap berfungsi.

### Filter Kategori

Gunakan salah satu:

- `Tabs` jika setiap kategori merepresentasikan view atau URL.
- `SegmentedControl` jika filter lokal tidak mengubah route.

State aktif:

- Fill Forest
- Teks putih
- Bukan hanya perubahan warna teks

Pada mobile, container dapat di-scroll horizontal.

### Detail Produk

Layout:

- Foto besar di kiri.
- Informasi dan aksi di kanan.
- Ditumpuk pada mobile.

Komponen:

- `Badge` atau `Text` untuk kategori.
- `Heading` untuk nama.
- `Text` untuk harga dan deskripsi.
- `SegmentedControl` untuk panas/dingin.
- `IconButton` untuk quantity.
- `Button` untuk tambah ke keranjang.

Kuantitas minimum adalah satu.

### Cart Drawer

Untuk akses cepat keranjang:

- Gunakan `Dialog`.
- Trigger adalah `IconButton` pada header.
- `Dialog.Content` dapat diberi class agar tampil seperti drawer dari kanan.
- Gunakan `Dialog.Title` walaupun judul visual disesuaikan.
- Sediakan close button yang dapat diakses.
- Focus trap dan Escape behavior bawaan Radix harus dipertahankan.

Pada halaman `/checkout`, ringkasan pesanan tetap tampil sebagai panel, bukan dialog.

### Checkout Form

Gunakan:

- `TextField.Root` untuk nama dan WhatsApp.
- `RadioCards.Root` untuk metode pengambilan.
- `Select.Root` untuk pembayaran.
- `TextArea` bila catatan pesanan ditambahkan.
- `Button` untuk submit.

Setiap field harus memiliki:

- Label
- Deskripsi bila diperlukan
- Pesan error yang terhubung secara semantik
- State disabled saat submit

Gunakan Server Actions atau route handler jika checkout terhubung ke backend. Jangan menampilkan success sebelum server mengonfirmasi pesanan.

### Order Summary

- Background Forest.
- Teks Canvas.
- Baris item dipisahkan border putih transparan.
- Total lebih dominan dari subtotal dan biaya.
- CTA menggunakan Canvas dengan teks Forest.
- Thumbnail tetap kecil agar informasi harga mendapat ruang cukup.

### Contact Form

- Surface Forest untuk membedakan form dari detail kontak.
- `TextField` untuk nama, email, dan subjek.
- `TextArea` untuk pesan.
- CTA Canvas dengan teks Forest.
- Gunakan validation state dan pesan error yang jelas.

### Success State

- Ikon check sederhana.
- Nomor pesanan.
- Status persiapan.
- Estimasi waktu.
- Metode pengambilan.
- Satu CTA kembali ke beranda.

Gunakan `Callout` hanya jika status membutuhkan penekanan tambahan. Jangan memakai confetti atau glow.

## 11. Detail Halaman

### Beranda `/`

- Hero dua kolom.
- Eyebrow.
- Headline editorial.
- CTA Katalog dan Tentang Kami.
- Rating dan estimasi waktu.
- Foto produk utama.
- Produk favorit.
- Tiga nilai brand.

Prioritas CTA:

1. Lihat menu
2. Cerita kami
3. Lihat semua favorit

### Katalog `/katalog`

- Heading dan deskripsi singkat.
- Search.
- Filter kategori.
- Grid produk.
- Empty state jika hasil tidak tersedia.
- Pagination atau load more bila data bertambah besar.

### Detail `/katalog/[slug]`

- Breadcrumb atau back link.
- Foto produk.
- Informasi produk.
- Pilihan penyajian.
- Quantity.
- Add to cart.
- Rekomendasi terkait bila relevan.

### Checkout `/checkout`

- Form pelanggan di kiri.
- Ringkasan di kanan.
- Satu kolom pada mobile.
- Loading dan error state saat submit.
- Tidak menampilkan konfirmasi palsu.

### Pesanan `/pesanan/[orderId]`

- Nomor pesanan.
- Status.
- Estimasi.
- Metode pengambilan.
- Daftar item bila tersedia.
- CTA kembali ke katalog atau beranda.

### Tentang `/tentang`

- Cerita brand.
- Foto cafe.
- Nilai utama.
- Statistik singkat.

### Kontak `/kontak`

- Alamat.
- Jam buka.
- Email dan telepon.
- Form kontak.
- Link media sosial.

## 12. State Interaksi

### Hover

- Transisi warna `150–200ms`.
- Tombol boleh bergerak naik 1px.
- Foto produk boleh scale hingga `1.035`.
- Tidak ada glow atau shadow besar.

### Focus

Pertahankan focus ring bawaan Radix atau sesuaikan dengan Terracotta tanpa menghilangkan visibilitasnya.

```css
:focus-visible {
  outline: 2px solid var(--brand-terracotta);
  outline-offset: 3px;
}
```

Jangan menerapkan reset outline yang menghilangkan focus indicator.

### Selected

- Gunakan kombinasi fill, border, dan label.
- Jangan bergantung pada warna teks saja.
- Gunakan atribut state Radix seperti `[data-state='checked']` atau `[data-state='active']` untuk styling.

### Disabled

- Gunakan prop `disabled`.
- Pertahankan behavior dan atribut aksesibel Radix.
- Opacity sekitar `50–60%`.
- Jangan hanya mengubah cursor.

### Loading

- Disable tombol submit.
- Gunakan `Spinner` di dalam tombol.
- Pertahankan label seperti `Memproses...`.
- Gunakan `Skeleton` hanya pada area yang benar-benar menunggu data.

### Empty

- Ikon sederhana.
- Heading singkat.
- Penjelasan satu kalimat.
- Satu CTA yang jelas.

### Error

- Gunakan warna error semantik.
- Jelaskan masalah dengan teks.
- Tempatkan error dekat sumber masalah.
- Gunakan `Callout` untuk error level halaman.

### Success

- Gunakan check icon sederhana.
- Tampilkan hasil dan langkah berikutnya.
- Jangan hanya mengandalkan toast untuk keberhasilan pesanan.

## 13. Responsivitas

### Mobile

- Mulai dari lebar `320px`.
- Padding horizontal `20px`.
- Layout dua kolom ditumpuk.
- Navigasi desktop diganti menu mobile.
- Filter kategori dapat di-scroll horizontal.
- CTA checkout dapat memakai lebar penuh.
- Product grid satu kolom.
- Dialog keranjang dapat menjadi drawer penuh atau hampir penuh.

### Tablet

- Product grid dua kolom.
- Navigasi desktop dapat tampil mulai breakpoint yang cukup.
- Ukuran foto tetap dominan.
- Checkout masih dapat ditumpuk jika ruang belum cukup.

### Desktop

- Container maksimum `1240px`.
- Product grid tiga kolom.
- Hero dan detail produk dua kolom.
- Checkout dua kolom.
- Gunakan whitespace dan asimetri sebagai dekorasi.

### Radix Responsive Props

Gunakan responsive props Radix untuk perubahan sederhana:

```tsx
<Grid columns={{ initial: '1', sm: '2', lg: '3' }} gap="5">
  {children}
</Grid>
```

Gunakan CSS media query untuk:

- Layout editorial kompleks
- Radius asimetris
- Drawer
- Sticky order summary
- Perubahan visual yang tidak dapat diekspresikan dengan prop sederhana

## 14. Fotografi

Fotografi harus:

- Hangat dan natural
- Memiliki tekstur kayu, keramik, linen, kopi, dan pastry
- Terasa realistis
- Tenang dan tidak terlalu ramai
- Konsisten dalam temperatur warna

Hindari:

- Logo pihak ketiga
- Cahaya dingin atau biru
- Flash keras
- Saturasi berlebihan
- Render produk mengambang
- Teks di dalam gambar
- Campuran foto dan ilustrasi 3D

### Implementasi `next/image`

```tsx
<Image
  src={product.image}
  alt={product.name}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className={styles.productImage}
/>
```

- Container harus memiliki `position: relative`.
- Gunakan `object-fit: cover`.
- Daftarkan remote image host pada konfigurasi Next.js bila gambar tidak lokal.
- Simpan aset brand-critical pada `public/images/`.

## 15. Motion

Motion hanya mendukung feedback.

### Diperbolehkan

- Transisi warna `150–200ms`
- Scale gambar produk hingga `1.035`
- Lift tombol 1px
- Animasi overlay bawaan Radix yang singkat

### Tidak Diperbolehkan

- Parallax besar
- Animasi terus-menerus
- Tombol memantul
- Animated gradient
- Glow pulse
- Transisi route yang mengganggu

Tambahkan reduced-motion fallback:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

## 16. Aksesibilitas

Radix menyediakan fondasi aksesibel, tetapi implementasi tetap harus diperiksa.

- Gunakan heading semantik.
- Gunakan `lang="id"` pada `<html>`.
- Setiap input memiliki label.
- Tombol ikon memiliki accessible name.
- Gambar penting memiliki alt deskriptif.
- Gambar dekoratif menggunakan `alt=""`.
- Jangan menghilangkan focus ring.
- Target sentuh minimal sekitar `40–48px`.
- Jangan menyampaikan status hanya dengan warna.
- Pertahankan keyboard behavior Dialog, Select, Tabs, dan RadioCards.
- Jangan mengganti elemen button dengan `div` yang dapat diklik.
- Gunakan `aria-live` untuk feedback cart jika perubahan tidak terlihat langsung.
- Pesan error harus terhubung ke field terkait.
- Periksa kontras custom color terhadap Canvas dan Forest.

## 17. Loading, Error, dan Route State Next.js

Gunakan file convention Next.js:

```text
app/
├── loading.tsx
├── error.tsx
├── not-found.tsx
└── katalog/
    ├── loading.tsx
    └── [slug]/
        └── not-found.tsx
```

### Loading

- Gunakan `Skeleton` mengikuti struktur konten.
- Jangan menampilkan spinner besar jika skeleton lebih informatif.
- Hindari layout shift.

### Error

- Gunakan `Callout` untuk menjelaskan error.
- Sediakan tombol coba lagi bila memungkinkan.
- Jangan menampilkan detail teknis kepada pelanggan.

### Not Found

- Gunakan pesan hangat.
- Sediakan link kembali ke katalog.
- Pertahankan header dan footer utama.

## 18. Checklist Implementasi

### Next.js

- [ ] Halaman menggunakan App Router.
- [ ] Server Components digunakan sebagai default.
- [ ] `'use client'` hanya digunakan pada komponen interaktif.
- [ ] Navigasi internal menggunakan `next/link`.
- [ ] Gambar menggunakan `next/image`.
- [ ] Font menggunakan `next/font`.
- [ ] Metadata tersedia untuk halaman penting.
- [ ] Loading, error, dan not-found state tersedia.

### Radix UI Themes

- [ ] `Theme` dipasang satu kali pada root.
- [ ] Komponen Radix digunakan sebelum membuat primitive baru.
- [ ] Focus, keyboard, dan ARIA behavior bawaan tidak dihilangkan.
- [ ] Responsive props digunakan untuk layout sederhana.
- [ ] Custom class hanya ditambahkan untuk identitas brand atau kebutuhan layout nyata.
- [ ] Dialog memiliki title dan close control.
- [ ] Input dan select memiliki label.

### Brand

- [ ] Wordmark ditulis `kopagmalam`.
- [ ] Canvas, Ink, Forest, dan Terracotta digunakan sesuai fungsi.
- [ ] Instrument Serif digunakan untuk display.
- [ ] DM Sans digunakan untuk UI dan body.
- [ ] Tidak ada gradient, glow, neon, atau glassmorphism.

### Responsivitas

- [ ] Dapat digunakan mulai lebar 320px.
- [ ] Product grid berubah 1/2/3 kolom.
- [ ] Checkout jelas pada mobile.
- [ ] Filter kategori dapat diakses pada layar kecil.
- [ ] Target sentuh memadai.

### State

- [ ] Hover dan focus terlihat.
- [ ] Loading mencegah submit ganda.
- [ ] Empty state memiliki CTA.
- [ ] Error menjelaskan langkah perbaikan.
- [ ] Success menampilkan hasil nyata dari server.

## 19. Prinsip Pengembangan

Saat menambah fitur:

1. Gunakan Server Component kecuali ada alasan untuk memakai client.
2. Gunakan komponen Radix Themes yang sesuai sebelum membuat komponen dasar baru.
3. Pertahankan behavior aksesibel dari Radix.
4. Gunakan token brand, bukan hex acak di setiap komponen.
5. Jangan menambah warna aksen tanpa kebutuhan kuat.
6. Jangan membuat checkout lebih kompleks daripada katalog.
7. Utamakan kejelasan informasi sebelum dekorasi.
8. Pastikan desain bekerja pada mobile dan desktop.
9. Perbarui dokumen ini saat token atau pola komponen berubah.
