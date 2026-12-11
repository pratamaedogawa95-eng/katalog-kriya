# Panduan Tampilan — Kala & Karsa (Katalog Kriya)

Ikuti panduan ini setiap kali membuat atau mengubah tampilan, supaya halaman etalase dan panel admin terlihat konsisten dengan nuansa kriya dan furnitur kayu[cite: 1, 2, 5]. Untuk menyesuaikan identitas, perbarui token di `app/globals.css` (bagian `@theme`) dan konfigurasi toko di `lib/toko.js`[cite: 5].

## Warna

Mendukung dua nuansa: **Warm Dark Craft** (default pada panel `/admin` dan mode gelap) dan **Warm Cream** (mode terang etalase)[cite: 1, 2].

| Token | Nilai Warm Dark Craft | Nilai Warm Cream | Dipakai untuk |
| --- | --- | --- | --- |
| `latar` | `#120e0b` | `#faf7f2` | Latar halaman utama |
| `permukaan` | `#1d1713` | `#ffffff` | Latar kartu, panel, baris tabel |
| `garis` | `rgba(255,255,255,0.10)` | `#e6dfd5` | Garis tepi dan pemisah |
| `teks` | `#f5f2ef` | `#1b1612` | Teks utama dan judul |
| `teks-lembut` | `#a89f96` | `#665e55` | Teks pendukung, kategori, metadata |
| `utama` | `#c85a17` | `#8f4314` | Tombol aksi utama (`Tambah produk`, `+ Pasang`), badge `Baru` |
| `utama-gelap` | `#a6470e` | `#6e320d` | Hover tombol utama |
| `harga` / `harga-latar` | `#e09f5a` / `#2b2017` | `#7a4e09` / `#fbefd8` | Label harga, stok, dan badge `Hemat` |
| `bahaya` | `#b84a39` | `#b42318` | Aksi hapus (`Hapus`) dan pesan error |

Pakai sebagai kelas Tailwind (misalnya `bg-permukaan`, `text-teks-lembut`, `border-garis`, `bg-utama`)[cite: 5]. Jangan menulis kode warna langsung di kelas[cite: 5]. Gunakan `tabular-nums` pada angka metrik, harga Rupiah (`Rp`), dan stok[cite: 1, 5].

## Huruf

- Satu jenis huruf utama: Plus Jakarta Sans (atau sans-serif modern yang konsisten)[cite: 5].
- Judul halaman dan bagian: `text-2xl` sampai `text-5xl`, `font-extrabold`[cite: 5].
- Teks biasa: ukuran bawaan, panjang baris nyaman dibaca (`max-w-prose`)[cite: 5].
- Tulisan memakai huruf kecil biasa (sentence case), bukan HURUF BESAR semua[cite: 5].

## Komponen

Gunakan komponen yang sudah ada sebelum membuat yang baru[cite: 5]:

| Komponen | Fungsi |
| --- | --- |
| `Tombol` | Tombol dan tautan berbentuk tombol (varian `utama`, `garis`, `bahaya`)[cite: 5] |
| `Input` | Kolom isian beserta label, termasuk textarea dan select |
| `KartuProduk` | Kartu produk di katalog dan simulasi |
| `TabelProduk` | Daftar/baris produk di halaman admin beserta aksi `Aktifkan`/`Nonaktifkan`, `Ubah`, `Hapus`[cite: 1, 5] |
| `FormProduk` | Form tambah dan ubah produk (kategori, ruangan, tanda, harga, stok, foto)[cite: 1, 5] |
| `NavAdmin` | Menu navigasi di halaman admin (`Produk`, `Kategori`, `Ruangan & tanda`, `Pengaturan`, `Ulasan`, `Akun`, `Log`, `Ganti password`, `Lihat toko`, `Keluar`)[cite: 1, 5] |
| `NavPublik` | Navigasi etalase (`Display`, `Simulasi`, `Katalog`, `Tentang`, `Kontak`) dan toggle tema[cite: 2] |
| `KanvasSimulasi` | Kanvas simulasi ruangan lokal + panel `Cari & pasang produk`[cite: 2] |

## Tata letak

- Lebar konten maksimal `max-w-5xl` (atau kontainer luas yang proporsional untuk dashboard/simulasi), rata kiri[cite: 1, 2, 5].
- Katalog: 2 kolom di HP, 3 kolom di layar lebar; grid ringkasan admin responsif multi-kolom[cite: 1, 5].
- Selalu cek tampilan di lebar HP (sekitar 390 px)[cite: 5].

## Bahasa

- Gunakan bahasa Indonesia yang singkat dan jelas[cite: 5].
- Label tombol menyebut aksinya: "Simpan produk", "Tambah produk", "Pesan via WhatsApp", bukan "Submit"[cite: 1, 5].
- Pesan error menjelaskan apa yang salah dan cara memperbaikinya[cite: 5].