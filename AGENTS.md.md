# Jurnal Prompt

Catat prompt penting selama membangun aplikasi: apa yang kamu minta, hasilnya, dan perbaikan yang dilakukan. Beri tanda **[SENDIRI]** untuk prompt yang kamu tulis sendiri (bukan dari lembar kerja)[cite: 6].

## US-01 Katalog dari database

**Prompt:** Kerjakan US-01

**Hasil:** Halaman katalog menampilkan produk aktif dari tabel `produk` di database (foto, kategori, nama, harga Rupiah) dengan tampilan warm cream & dark craft.

**Perbaikan:** Menyesuaikan format harga Rupiah (`tabular-nums`) dan menampilkan pesan kosong saat belum ada produk.

## US-02 Detail produk

**Prompt:** Kerjakan US-02

**Hasil:** Halaman `/produk/[id]` menampilkan foto, kategori, ruangan, tanda, nama, harga, stok, dan deskripsi produk dari database, serta halaman "tidak ditemukan" bila ID tidak valid.

**Perbaikan:** Memastikan produk berstatus `Nonaktif` ikut diarahkan ke halaman "tidak ditemukan".

## US-03 Pesan via WhatsApp

**Prompt:** Kerjakan US-03

**Hasil:** Tombol "Pesan via WhatsApp" mengarah ke nomor tujuan toko dengan pesan otomatis berisi nama dan harga produk di HP maupun laptop.

**Perbaikan:** Memastikan karakter spasi dan simbol Rupiah di-encode rapi pada URL WhatsApp.

## US-04 Login admin

**Prompt:** Kerjakan US-04

**Hasil:** Halaman `/admin/login` memproses login via Supabase Auth di server, mengarahkan ke `/admin` saat berhasil, dan tombol "Keluar" mengakhiri sesi.

**Perbaikan:** Memperjelas pesan error saat email atau password salah.

## US-05 Ganti password

**Prompt:** Kerjakan US-05

**Hasil:** Form ganti password admin memvalidasi minimal 8 karakter dan kesamaan konfirmasi password lalu memperbarui kredensial di server.

**Perbaikan:** Menambahkan notifikasi berhasil dan error per field yang jelas.

## US-06 Proteksi halaman admin

**Prompt:** Kerjakan US-06

**Hasil:** Seluruh rute `/admin/*` mengalihkan pengguna yang belum login ke `/admin/login` dan memverifikasi sesi di server pada setiap aksi mutasi data.

**Perbaikan:** Menambahkan pengecekan ulang sesi pada endpoint ekspor/impor CSV dan moderasi ulasan.

## US-07 List Produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-07 dengan tampilan daftar produk horizontal ber-thumbnail, badge status (`Nonaktif`, `Hemat`, `Baru`), metadata `Kategori · Ruangan · Rp · Stok`, dan tombol `Aktifkan`/`Nonaktifkan`, `Ubah`, `Hapus`[cite: 1].

**Hasil:** Daftar produk di `/admin` diambil langsung dari database beserta thumbnail dan tombol aksi cepat per baris[cite: 1].

**Perbaikan:** Menyelaraskan lebar kolom dan tata letak tombol aksi agar tetap rapi di layar mobile.

## US-08 Tambah produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-08 dengan dukungan pilihan kategori, ruangan (`Indoor`, `Outdoor`, `Indoor & outdoor`), tanda/badge, harga, stok, dan deskripsi[cite: 1].

**Hasil:** Form tambah produk menyimpan data baru ke database dengan validasi server dan kembali ke `/admin`[cite: 4].

**Perbaikan:** Menambahkan nilai default stok dan status aktif agar input lebih cepat.

## US-09 Ubah produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-09 agar form edit memuat data lama produk termasuk kategori, ruangan, tanda, harga, stok, dan foto[cite: 1].

**Hasil:** Form ubah produk terisi otomatis data lama dan memperbarui database saat disimpan[cite: 4].

**Perbaikan:** Memastikan perubahan stok dan harga langsung memperbarui metrik nilai stok di dashboard[cite: 1].

## US-10 Hapus produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-10 dengan tombol "Hapus" berbingkai merah bata dan konfirmasi sebelum menghapus[cite: 1, 4].

**Hasil:** Produk terhapus dari database setelah konfirmasi dan aksi diperiksa di server[cite: 4].

**Perbaikan:** Menambahkan pencatatan ke log aktivitas admin saat produk dihapus[cite: 1].

## US-11 Filter kategori atau pencarian **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-11 di halaman katalog publik dengan pencarian nama produk serta filter kategori dan ruangan[cite: 1, 2].

**Hasil:** Pengunjung dapat mencari produk dan menyaring berdasarkan kategori maupun ruangan secara akurat[cite: 1, 2].

**Perbaikan:** Menyinkronkan parameter pencarian dan filter pada URL.

## US-19 Status stok **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-19 agar stok produk tampil di katalog dan tombol pesan WhatsApp dinonaktifkan jika stok 0[cite: 1, 4].

**Hasil:** Produk dengan stok 0 bertanda "Habis" dan tidak bisa dipesan lewat tombol WhatsApp[cite: 4].

**Perbaikan:** Menambahkan indikator stok menipis (`≤ 5`) pada ringkasan admin[cite: 1].

## US-20 Harga coret dan badge **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-20 untuk menampilkan badge produk seperti `Baru` dan `Hemat` pada kartu katalog maupun daftar admin[cite: 1].

**Hasil:** Badge `Baru` dan `Hemat` tampil konsisten sesuai tanda yang dipilih pada produk[cite: 1].

**Perbaikan:** Membedakan warna badge `Baru` (terracotta) dan `Hemat` (amber/olive)[cite: 1].

## US-22 Halaman Tentang dan kontak toko **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-22 untuk menu `Tentang` dan `Kontak` di navigasi utama Kala & Karsa[cite: 2].

**Hasil:** Halaman informasi profil toko/pengerajin, alamat, jam operasional, dan kontak tampil rapi dan tertaut di navbar[cite: 2, 4].

**Perbaikan:** Menghubungkan data profil dan kontak dengan pengaturan toko dari admin.

## US-25 Mode gelap **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-25 dengan tombol toggle tema terang (*warm cream*) dan gelap (*warm dark craft*) di navbar[cite: 1, 2].

**Hasil:** Pengguna dapat berpindah tema terang dan gelap dengan pilihan tersimpan di browser[cite: 2, 4].

**Perbaikan:** Memastikan kontras teks dan border tetap jelas di kedua mode[cite: 1, 2].

## US-30 Dashboard ringkasan admin **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-30 di `/admin` dengan kartu ringkasan: `Produk`, `Total stok`, `Stok habis`, `Stok menipis (≤ 5)`, `Kategori`, `Ruangan`, `Tanda (+)`, `Ulasan menunggu`, dan `Nilai stok`[cite: 1].

**Hasil:** Seluruh 9 kartu metrik ringkasan toko terhitung otomatis dari database dalam format angka tabular[cite: 1].

**Perbaikan:** Memformat `Nilai stok` ke format mata uang Rupiah penuh (`Rp 262.815.010`)[cite: 1].

## US-31 Kelola kategori **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-31 pada tab `Kategori` di panel admin untuk tambah, ubah, dan hapus kategori produk[cite: 1].

**Hasil:** Daftar kategori dapat dikelola penuh oleh admin dan langsung muncul di pilihan form produk[cite: 1, 4].

**Perbaikan:** Menambahkan peringatan jika kategori masih digunakan oleh produk aktif.

## US-32 Aktif atau nonaktifkan produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-32 dengan tombol `Aktifkan` / `Nonaktifkan` langsung di setiap baris produk admin dan badge `Nonaktif`[cite: 1].

**Hasil:** Admin dapat mengubah status aktif produk dalam satu klik dan produk nonaktif otomatis tersembunyi dari toko publik[cite: 1, 4].

**Perbaikan:** Menyegarkan ringkasan jumlah produk aktif secara otomatis setelah status diubah.

## US-33 Cari dan paginasi di list admin **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-33 dengan kolom input `Cari nama atau kategori` dan tombol `Cari` di bagian Produk halaman `/admin`[cite: 1].

**Hasil:** Pencarian produk di panel admin menyaring daftar berdasarkan nama atau kategori dari database[cite: 1].

**Perbaikan:** Menjaga kata kunci pencarian tetap tersimpan di URL saat halaman dimuat ulang[cite: 4].

## US-35 Ekspor produk ke CSV **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-35 dengan tombol `Ekspor CSV` di header bagian Produk halaman `/admin`[cite: 1].

**Hasil:** Admin dapat mengunduh seluruh data produk dalam format CSV yang dibuat dari server[cite: 1, 4].

**Perbaikan:** Mengamankan karakter koma dan tanda kutip pada deskripsi agar kolom CSV tidak berantakan[cite: 4].

## US-38 & US-39 Ulasan dan moderasi ulasan **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-38 dan US-39 dengan tab `Ulasan` di admin serta penghitung `Ulasan menunggu` di ringkasan toko[cite: 1].

**Hasil:** Pengunjung dapat mengirim ulasan produk, dan admin dapat menyetujui, menyembunyikan, atau menghapus ulasan dari panel admin[cite: 1, 4].

**Perbaikan:** Memastikan hanya ulasan yang disetujui yang tampil di halaman publik[cite: 4].

## US-40 & US-41 Catat klik WhatsApp & Produk terlaris **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-40 dan US-41 dengan kartu `Produk terlaris (klik WhatsApp 30 hari terakhir)` di `/admin` beserta pesan info saat belum ada klik[cite: 1].

**Hasil:** Klik tombol "Pesan via WhatsApp" tercatat di database tanpa menghambat pembukaan WA dan direkap pada kartu `Produk terlaris`[cite: 1, 4].

**Perbaikan:** Menampilkan teks panduan ketika jumlah klik 30 hari terakhir masih 0[cite: 1].

## US-43, US-44, US-45 Pengaturan toko, Akun & Log aktivitas **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-43, US-44, dan US-45 pada menu navigasi admin `Pengaturan`, `Akun`, dan `Log`[cite: 1].

**Hasil:** Admin dapat mengubah pengaturan toko (nomor WA, profil), mengelola akun admin, dan melihat riwayat aktivitas perubahan data di menu `Log`[cite: 1, 4].

**Perbaikan:** Memastikan akun admin yang sedang login tidak dapat menghapus dirinya sendiri[cite: 4].

## US-46 Impor produk dari CSV **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-46 dengan tombol `Impor CSV` di sebelah `Ekspor CSV` pada halaman `/admin`[cite: 1].

**Hasil:** Admin dapat mengunggah berkas CSV untuk menambahkan banyak produk sekaligus dengan validasi per baris di server[cite: 1, 4].

**Perbaikan:** Menampilkan ringkasan jumlah baris berhasil dan nomor baris yang gagal validasi[cite: 4].

## US-51 Simulasi ruangan lokal **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-51 untuk menu `Simulasi` (`Simulasi ruangan`) dengan tombol `Pilih foto` (tanpa unggah ke server), opsi `atau pakai ruangan contoh`, panel `Cari & pasang produk` dengan tombol `+ Pasang`, dan geser posisi produk di kanvas[cite: 2].

**Hasil:** Pengunjung dapat mencoba menempatkan foto produk kriya/furnitur di atas foto ruangannya sendiri secara lokal di browser[cite: 2].

**Perbaikan:** Menambahkan filter kategori pada panel `Cari & pasang produk` dan kontrol geser/ukuran produk di kanvas[cite: 2].

## US-52 Kelola ruangan dan tanda produk **[SENDIRI]**

**Prompt:** **[SENDIRI]** Kerjakan US-52 pada menu `Ruangan & tanda` di panel `/admin` untuk mengatur opsi ruangan (`Indoor`, `Outdoor`, `Indoor & outdoor`) dan tanda/badge (`Baru`, `Hemat`)[cite: 1].

**Hasil:** Admin dapat menambah dan mengelola daftar ruangan serta tanda produk yang terhubung dengan ringkasan toko dan filter katalog[cite: 1].

**Perbaikan:** Menampilkan jumlah total `Ruangan` dan `Tanda (+)` secara real-time di kartu ringkasan `/admin`[cite: 1].

## Debugging dan fitur bonus

- **Perbaikan Layout Admin & Simulasi:** Menyesuaikan *warm dark craft* (`#120e0b` & `#1d1713`) pada panel `/admin` dan *warm cream* pada halaman `Simulasi` agar kontras elemen tetap nyaman[cite: 1, 2].
- **Validasi Privasi Simulasi Ruangan:** Memastikan file gambar pada fitur `Simulasi ruangan` hanya dibaca via browser (`URL.createObjectURL` / `FileReader`) tanpa dikirim ke API server[cite: 2].