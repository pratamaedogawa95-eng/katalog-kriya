# PRD: Kala & Karsa (Katalog Kriya) + Order WhatsApp

## Tujuan

Membuat katalog produk kriya dan furnitur online dengan halaman etalase interaktif (termasuk simulasi ruangan lokal di browser), pemesanan langsung lewat WhatsApp, serta panel admin untuk mengelola katalog, stok, kategori, ruangan/tanda, ulasan, dan riwayat aktivitas[cite: 1, 2].

## Pengguna

| Pengguna | Kebutuhan |
| --- | --- |
| Pengunjung (calon pembeli) | Melihat produk, kategori, ruangan, badge, harga, stok, dan ulasan; mencoba simulasi ruangan; memesan cepat lewat WhatsApp |
| Admin (pemilik toko) | Masuk dengan aman, mengganti password, mengelola produk, stok, kategori, ruangan/tanda, ulasan, dan log toko |

## Ruang lingkup

### Wajib (jalur offline)

| Fitur | User story |
| --- | --- |
| Katalog produk dari database | US-01 |
| Halaman detail produk | US-02 |
| Pesan via WhatsApp dengan pesan otomatis | US-03 |
| Login admin | US-04 |
| Ganti password admin | US-05 |
| Halaman admin hanya untuk admin yang login | US-06 |

### Fitur katalog kriya & lanjutan (US-07 s.d. US-50+)

| Fitur | User story |
| --- | --- |
| List produk di halaman admin | US-07 |
| Tambah produk | US-08 |
| Ubah produk | US-09 |
| Hapus produk | US-10 |
| Filter kategori atau pencarian | US-11 |
| Pilih jumlah atau varian sebelum pesan | US-12 |
| Aplikasi bisa di-install di HP (PWA) | US-13 |
| Deskripsi produk dibuat AI | US-14 |
| Mode terang & gelap (termasuk warm dark craft) | US-25 |
| Dashboard ringkasan & nilai stok admin | US-30 |
| Kelola kategori | US-31 |
| Aktif atau nonaktifkan produk | US-32 |
| Ekspor produk ke CSV | US-35 |
| Ulasan dan rating | US-38 |
| Moderasi ulasan di admin | US-39 |
| Catat klik pesan WhatsApp & produk terlaris | US-40, US-41 |
| Pengaturan toko dari admin | US-43 |
| Kelola akun admin | US-44 |
| Log aktivitas admin | US-45 |
| Impor produk dari CSV | US-46 |
| Simulasi ruangan lokal (tanpa unggah ke server) | US-51 |
| Kelola ruangan & tanda/badge produk (Baru, Hemat) | US-52 |

## Di luar ruang lingkup

- Keranjang belanja dan pembayaran online penuh
- Pengunggahan foto simulasi ruangan ke server (diproses lokal di sisi klien)[cite: 2]
- Pendaftaran akun pengunjung atau pendaftaran akun admin terbuka dari publik

## Kriteria keberhasilan

- Aplikasi dapat dibuka siapa saja melalui link Vercel.
- Pengunjung bisa memesan produk lewat WhatsApp dalam maksimal 3 klik dari katalog atau detail produk.
- Data produk dan aksi admin terlindungi di sisi server; password admin bawaan sudah diganti.
- Simulasi ruangan bekerja lokal tanpa mengirim foto ruangan ke server[cite: 2].

## Batasan teknis

- Stack: Next.js 16, Tailwind CSS 4, Supabase, Vercel (paket gratis).
- Akses database dan mutasi data dilakukan di sisi server; tidak ada kunci rahasia/service key di browser.
- Foto simulasi ruangan diolah secara lokal di browser pengguna[cite: 2].