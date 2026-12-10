# User Story

Setiap user story diberi nomor. Pakai nomor ini di prompt ("kerjakan US-01") dan di pesan commit (`US-01: katalog dari database`)[cite: 4].

Setiap kriteria selesai diberi poin, dan jumlahnya sama dengan poin user story. User story dinyatakan selesai kalau semua kriterianya terpenuhi[cite: 4].

## Cara penilaian

- **Lulus:** US-01 sampai US-06 selesai (semua kriteria terpenuhi)[cite: 4].
- **Bonus:** US-07 sampai US-52 hanya dihitung kalau kamu sudah lulus. Kerjakan berurutan sampai waktu atau kuota AI-mu habis; tidak semua harus selesai[cite: 4].
- **Poin:** US-01 sampai US-14 masing-masing 10 poin. US-15 sampai US-52 bernilai 5, 10, atau 15 poin sesuai beban kerjanya[cite: 4].
- Selain user story, ada penilaian keamanan dan jurnal prompt (`PROMPTS.md`)[cite: 4].

## Wajib

### US-01 Katalog dari database

Sebagai pengunjung, saya ingin melihat semua produk toko dalam satu halaman, supaya saya tahu apa saja yang dijual[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Halaman `/` menampilkan semua produk dari tabel `produk` di Supabase, bukan dari `lib/data-contoh.js`. Kalau kamu mengerjakan paginasi (US-16) atau menyembunyikan produk nonaktif (US-32), kriteria ini tetap terpenuhi. (3 poin)[cite: 4]
- Data diambil di sisi server. (2 poin)[cite: 4]
- Setiap kartu menampilkan foto, kategori, nama, dan harga dalam format rupiah. (3 poin)[cite: 4]
- Jika belum ada produk, halaman menampilkan pesan yang jelas. (2 poin)[cite: 4]

### US-02 Detail produk

Sebagai pengunjung, saya ingin melihat detail satu produk, supaya saya yakin sebelum memesan[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Halaman `/produk/[id]` menampilkan foto, kategori, nama, harga, dan deskripsi dari database. (6 poin)[cite: 4]
- Produk yang tidak ada menampilkan halaman "tidak ditemukan". (4 poin)[cite: 4]

### US-03 Pesan via WhatsApp

Sebagai pengunjung, saya ingin menekan satu tombol untuk memesan lewat WhatsApp, supaya saya tidak perlu mengetik ulang nama produk[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Tombol "Pesan via WhatsApp" membuka WhatsApp ke nomor di `lib/toko.js`. (4 poin)[cite: 4]
- Pesan sudah terisi otomatis dengan nama dan harga produk. (4 poin)[cite: 4]
- Berfungsi di HP dan di laptop. (2 poin)[cite: 4]

### US-04 Login admin

Sebagai admin, saya ingin masuk dengan email dan password, supaya hanya saya yang bisa mengelola toko[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Login memakai Supabase Auth, diproses di server. (4 poin)[cite: 4]
- Login berhasil mengarah ke `/admin`; login gagal menampilkan pesan yang jelas. (3 poin)[cite: 4]
- Tombol "Keluar" mengakhiri sesi dan kembali ke halaman login. (3 poin)[cite: 4]

### US-05 Ganti password

Sebagai admin, saya ingin mengganti password, supaya password bawaan tidak bisa dipakai orang lain[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Form di `/admin/password` mengganti password admin yang sedang login. (4 poin)[cite: 4]
- Password baru minimal 8 karakter dan harus sama dengan konfirmasinya. (3 poin)[cite: 4]
- Menampilkan pesan berhasil atau pesan error yang jelas. (3 poin)[cite: 4]

### US-06 Proteksi halaman admin

Sebagai admin, saya ingin halaman admin tertutup untuk orang lain, supaya data toko aman[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Membuka halaman `/admin` mana pun tanpa login akan dialihkan ke `/admin/login`. (5 poin)[cite: 4]
- Setiap aksi yang mengubah data memeriksa login di server. (5 poin)[cite: 4]

## Bonus

### US-07 List Produk

Sebagai admin, saya ingin produk pada page `/admin` mengambil data dari database[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Daftar produk di `/admin` diambil dari database, bukan data contoh. (10 poin)[cite: 4]

### US-08 Tambah produk

Sebagai admin, saya ingin menambah produk baru dari halaman admin[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Form di `/admin/produk/baru` menyimpan produk ke database. (5 poin)[cite: 4]
- Setelah menyimpan, halaman kembali ke `/admin`. (2 poin)[cite: 4]
- Aksinya terlindungi login: tanpa login ditolak oleh server. (3 poin)[cite: 4]

### US-09 Ubah produk

Sebagai admin, saya ingin mengubah data produk[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Form di `/admin/produk/[id]/ubah` terisi data lama. (4 poin)[cite: 4]
- Perubahan tersimpan ke database. (3 poin)[cite: 4]
- Aksinya terlindungi login: tanpa login ditolak oleh server. (3 poin)[cite: 4]

### US-10 Hapus produk

Sebagai admin, saya ingin menghapus produk[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Tombol "Hapus" meminta konfirmasi. (4 poin)[cite: 4]
- Produk terhapus dari database. (3 poin)[cite: 4]
- Aksinya terlindungi login: tanpa login ditolak oleh server. (3 poin)[cite: 4]

### US-11 Filter kategori atau pencarian

Sebagai pengunjung, saya ingin menyaring produk berdasarkan kategori atau mencari nama produk[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Pengunjung bisa menyaring produk per kategori atau mencari nama produk, dan hasilnya sesuai. (10 poin)[cite: 4]

### US-12 Pilih jumlah atau varian

Sebagai pengunjung, saya ingin memilih jumlah atau varian sebelum memesan, dan pilihan itu ikut tertulis di pesan WhatsApp[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Pengunjung bisa memilih jumlah atau varian sebelum memesan. (5 poin)[cite: 4]
- Pilihan itu ikut tertulis di pesan WhatsApp. (5 poin)[cite: 4]

### US-13 PWA

Sebagai pengunjung, saya ingin memasang katalog di layar HP seperti aplikasi. Ikon tersedia di `public/icons`[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada web app manifest yang ditautkan di halaman. (4 poin)[cite: 4]
- Ikon tersedia di `public/icons` dan dirujuk di manifest. (3 poin)[cite: 4]
- Katalog bisa di-install ke layar utama HP. (3 poin)[cite: 4]

### US-14 Deskripsi produk dibuat AI

Sebagai admin, saya ingin membuat deskripsi produk secara otomatis dengan AI (Gemini API) dari nama dan kategori produk[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Admin bisa membuat deskripsi otomatis dari nama dan kategori produk. (4 poin)[cite: 4]
- Gemini API dipanggil dari server, kunci tidak ada di browser. (3 poin)[cite: 4]
- Hasilnya mengisi kolom deskripsi sebelum produk disimpan. (3 poin)[cite: 4]

Catatan: bonus US-08, US-09, dan US-10 hanya dihitung jika aksinya terlindungi login[cite: 4].

## Bonus lanjutan

### US-15 Urutkan produk

Sebagai pengunjung, saya ingin mengurutkan produk, supaya cepat menemukan yang murah atau yang terbaru[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Ada pilihan urutan: termurah, termahal, terbaru. (3 poin)[cite: 4]
- Urutan diterapkan saat mengambil data (query), bukan hanya di tampilan. (2 poin)[cite: 4]

### US-16 Paginasi atau muat lebih banyak

Sebagai pengunjung, saya ingin daftar produk tidak terlalu panjang, supaya halaman cepat dibuka[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Daftar produk dipecah per halaman atau ada tombol "muat lebih banyak". (4 poin)[cite: 4]
- Pembatasan jumlah dilakukan di query database, bukan hanya disembunyikan. (3 poin)[cite: 4]
- Navigasi antar halaman berfungsi dan jumlah halaman benar. (3 poin)[cite: 4]

### US-17 Produk terkait di halaman detail

Sebagai pengunjung, saya ingin melihat produk lain yang mirip, supaya saya punya pilihan lain[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Halaman detail menampilkan beberapa produk lain dari kategori yang sama. (3 poin)[cite: 4]
- Produk yang sedang dibuka tidak ikut ditampilkan, dan data diambil dari database. (2 poin)[cite: 4]

### US-18 Galeri beberapa foto produk

Sebagai pengunjung, saya ingin melihat beberapa foto satu produk, supaya saya tahu bentuk produknya dari berbagai sisi[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Satu produk bisa punya lebih dari satu foto. (4 poin)[cite: 4]
- Halaman detail menampilkan galeri dengan foto utama dan gambar kecil. (3 poin)[cite: 4]
- Pengunjung bisa berganti foto, dan produk dengan satu foto tetap tampil normal. (3 poin)[cite: 4]

### US-19 Status stok

Sebagai pengunjung, saya ingin tahu produk yang habis, supaya saya tidak memesan produk yang tidak ada[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Produk punya status atau jumlah stok di database. (2 poin)[cite: 4]
- Produk yang habis diberi penanda "Habis" dan tombol pesan WhatsApp dinonaktifkan atau disembunyikan. (3 poin)[cite: 4]

### US-20 Harga coret dan badge

Sebagai pengunjung, saya ingin melihat harga diskon dan label produk, supaya saya tahu mana yang sedang promo atau baru[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Produk bisa punya harga diskon, dan harga normal tampil dicoret di kartu dan halaman detail. (3 poin)[cite: 4]
- Badge "Baru" atau "Terlaris" tampil berdasarkan data produk. (2 poin)[cite: 4]

### US-21 Keranjang, pesan semua via WhatsApp

Sebagai pengunjung, saya ingin memesan beberapa produk sekaligus, supaya tidak perlu mengirim pesan satu per satu[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Ada tombol "Tambah ke keranjang" di kartu atau halaman detail. (4 poin)[cite: 4]
- Keranjang bisa mengubah jumlah dan menghapus item, dan total harga benar. (4 poin)[cite: 4]
- Isi keranjang bertahan saat pindah halaman. (4 poin)[cite: 4]
- Satu tombol mengirim seluruh isi keranjang dalam satu pesan WhatsApp ke nomor di `lib/toko.js`. (3 poin)[cite: 4]

### US-22 Halaman Tentang dan kontak toko

Sebagai pengunjung, saya ingin tahu siapa pemilik toko dan cara menghubunginya, supaya saya percaya pada toko ini[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Ada halaman (misalnya `/tentang`) berisi profil toko, alamat, jam buka, dan kontak. (3 poin)[cite: 4]
- Halaman tertaut dari navigasi atau footer. (2 poin)[cite: 4]

### US-23 Bagikan atau salin link produk

Sebagai pengunjung, saya ingin membagikan produk ke teman, supaya mereka bisa melihatnya[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Halaman detail punya tombol bagikan atau salin link (Web Share API atau clipboard). (3 poin)[cite: 4]
- Ada umpan balik setelah ditekan, misalnya "Link tersalin". (2 poin)[cite: 4]

### US-24 Favorit tersimpan di browser

Sebagai pengunjung, saya ingin menandai produk favorit, supaya mudah menemukannya lagi[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada tombol favorit di kartu atau halaman detail. (4 poin)[cite: 4]
- Favorit tersimpan di browser dan bertahan setelah halaman dimuat ulang. (3 poin)[cite: 4]
- Ada tampilan yang hanya berisi produk favorit. (3 poin)[cite: 4]

### US-25 Mode gelap

Sebagai pengunjung, saya ingin memilih tampilan gelap, supaya nyaman dilihat di malam hari[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada tombol untuk berpindah antara mode terang dan gelap. (4 poin)[cite: 4]
- Pilihan diingat setelah halaman dimuat ulang. (3 poin)[cite: 4]
- Semua teks tetap terbaca di kedua mode. (3 poin)[cite: 4]

### US-26 Metadata SEO dan Open Graph

Sebagai pemilik toko, saya ingin link produk tampil rapi saat dibagikan, supaya menarik pembeli[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Halaman detail memakai `generateMetadata` untuk judul dan deskripsi yang sesuai produk. (3 poin)[cite: 4]
- Open Graph memuat nama dan foto produk. (2 poin)[cite: 4]

### US-27 sitemap.xml dan robots.txt

Sebagai pemilik toko, saya ingin mesin pencari menemukan semua produk, supaya toko lebih mudah ditemukan[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- `sitemap.xml` dibuat dari database dan memuat halaman produk. (3 poin)[cite: 4]
- `robots.txt` valid dan menunjuk ke sitemap. (2 poin)[cite: 4]

### US-28 Halaman 404 dan loading kustom

Sebagai pengunjung, saya ingin pesan yang ramah saat halaman tidak ada atau sedang dimuat[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Ada `not-found.jsx` kustom dengan tautan kembali ke beranda. (3 poin)[cite: 4]
- Ada `loading.jsx` atau skeleton di halaman yang mengambil data. (2 poin)[cite: 4]

### US-29 Upload foto ke Supabase Storage

Sebagai admin, saya ingin mengunggah foto produk dari komputer, supaya tidak perlu mengisi link foto manual[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Form produk punya input file foto. (4 poin)[cite: 4]
- File diunggah ke Supabase Storage dari server, kunci tidak ada di browser. (4 poin)[cite: 4]
- URL foto tersimpan di produk dan foto tampil di katalog. (4 poin)[cite: 4]
- Tipe file (gambar) dan ukuran maksimal divalidasi dengan pesan error yang jelas. (3 poin)[cite: 4]

### US-30 Dashboard ringkasan admin

Sebagai admin, saya ingin melihat ringkasan toko, supaya saya tahu kondisi katalog sekilas[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- `/admin` menampilkan jumlah produk dan metrik stok/nilai stok dari database. (4 poin)[cite: 4]
- Menampilkan ringkasan per kategori, ruangan, tanda, stok habis/menipis (`≤ 5`), dan ulasan menunggu. (3 poin)[cite: 4]
- Hanya bisa dibuka setelah login. (3 poin)[cite: 4]

### US-31 Kelola kategori

Sebagai admin, saya ingin mengatur daftar kategori, supaya produk terkelompok rapi[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Admin bisa menambah kategori. (4 poin)[cite: 4]
- Admin bisa mengubah nama kategori. (3 poin)[cite: 4]
- Admin bisa menghapus kategori, dan kategori yang masih dipakai produk ditolak atau ditangani dengan jelas. (4 poin)[cite: 4]
- Daftar kategori di form produk berasal dari data ini, dan semua aksi memeriksa login di server. (4 poin)[cite: 4]

### US-32 Aktif atau nonaktifkan produk

Sebagai admin, saya ingin menyembunyikan produk tanpa menghapusnya, supaya bisa ditampilkan lagi nanti[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada tombol aktif atau nonaktif untuk produk di halaman admin. (4 poin)[cite: 4]
- Produk nonaktif tidak muncul di katalog publik, dan halaman detailnya menampilkan "tidak ditemukan". (3 poin)[cite: 4]
- Aksinya memeriksa login di server. (3 poin)[cite: 4]

### US-33 Cari dan paginasi di list admin

Sebagai admin, saya ingin mencari produk di halaman admin, supaya cepat menemukan yang saya cari[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada kolom cari di `/admin` yang menyaring lewat query database. (4 poin)[cite: 4]
- Daftar produk dipaginasi. (3 poin)[cite: 4]
- Kata kunci dan nomor halaman tersimpan di URL, jadi tetap ada setelah dimuat ulang. (3 poin)[cite: 4]

### US-34 Validasi form admin di server

Sebagai admin, saya ingin form menolak data yang salah, supaya katalog tidak berisi data rusak[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Server memvalidasi input: nama wajib, harga angka positif. (4 poin)[cite: 4]
- Pesan error tampil per field di bawah input yang salah. (3 poin)[cite: 4]
- Nilai yang sudah diisi tidak hilang saat terjadi error. (3 poin)[cite: 4]

### US-35 Ekspor produk ke CSV

Sebagai admin, saya ingin mengunduh daftar produk, supaya bisa dibuka di spreadsheet[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada tombol "Ekspor CSV" yang mengunduh semua produk. (4 poin)[cite: 4]
- CSV dibuat di server, kolom dan header jelas, dan karakter khusus (koma, kutip) aman. (3 poin)[cite: 4]
- Endpoint memeriksa login: tanpa login ditolak. (3 poin)[cite: 4]

### US-36 Terakhir dilihat

Sebagai pengunjung, saya ingin melihat produk yang baru saya buka, supaya mudah kembali ke sana[cite: 4].

Bernilai 5 poin[cite: 4].

Kriteria selesai:

- Produk yang dibuka tersimpan di browser dengan batas jumlah tertentu. (3 poin)[cite: 4]
- Bagian "Terakhir dilihat" tampil di beranda dan tidak muncul bila masih kosong. (2 poin)[cite: 4]

### US-37 Bandingkan 2 produk

Sebagai pengunjung, saya ingin membandingkan dua produk, supaya saya bisa memilih yang cocok[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Pengunjung bisa memilih dua produk untuk dibandingkan. (4 poin)[cite: 4]
- Halaman perbandingan menampilkan kedua produk berdampingan: foto, kategori, harga, deskripsi. (4 poin)[cite: 4]
- Memilih lebih dari dua ditolak dengan pesan atau menggantikan pilihan lama. (4 poin)[cite: 4]
- Produk yang tidak ada ditangani dengan jelas, misalnya halaman "tidak ditemukan". (3 poin)[cite: 4]

### US-38 Ulasan dan rating

Sebagai pengunjung, saya ingin memberi ulasan dan rating, supaya pembeli lain terbantu[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Form ulasan (nama, rating 1 sampai 5, komentar) tampil di halaman detail. (4 poin)[cite: 4]
- Ulasan disimpan ke database lewat Server Action dengan validasi di server. (4 poin)[cite: 4]
- Daftar ulasan dan rata-rata rating tampil di halaman detail. (4 poin)[cite: 4]
- Ada perlindungan spam dasar: batas panjang dan honeypot atau batas kiriman. (3 poin)[cite: 4]

### US-39 Moderasi ulasan di admin

Sebagai admin, saya ingin mengelola ulasan, supaya ulasan yang tidak pantas tidak tampil[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Ada halaman admin yang menampilkan semua ulasan. (4 poin)[cite: 4]
- Admin bisa menyetujui, menyembunyikan, atau menghapus ulasan, dengan login diperiksa di server. (3 poin)[cite: 4]
- Ulasan yang belum disetujui atau disembunyikan tidak tampil di halaman publik dan tidak dihitung di rata-rata rating. (3 poin)[cite: 4]

### US-40 Catat klik pesan WhatsApp

Sebagai pemilik toko, saya ingin tahu produk mana yang sering dipesan, supaya saya bisa menyiapkan stok[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Klik tombol pesan WhatsApp tercatat di tabel database (produk dan waktu). (4 poin)[cite: 4]
- Pencatatan lewat Server Action atau route handler dan tidak menghambat pembukaan WhatsApp. (3 poin)[cite: 4]
- Tidak menyimpan data pribadi pengunjung. (3 poin)[cite: 4]

### US-41 Produk terlaris di dashboard

Sebagai admin, saya ingin melihat produk yang paling sering dipesan, supaya saya tahu produk andalan[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Dashboard menampilkan produk dengan klik pesan terbanyak (misalnya 30 hari terakhir). (4 poin)[cite: 4]
- Angkanya dihitung dari tabel pencatatan klik di database. (3 poin)[cite: 4]
- Jika belum ada data, tampil pesan yang jelas. (3 poin)[cite: 4]

### US-42 Banner promo di beranda

Sebagai admin, saya ingin memasang banner promo, supaya pengunjung tahu ada penawaran[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Admin bisa membuat dan mengubah banner (judul, teks, gambar, tautan), dengan login diperiksa di server. (4 poin)[cite: 4]
- Beranda menampilkan banner aktif dari database. (3 poin)[cite: 4]
- Banner bisa dinonaktifkan, dan banner nonaktif tidak tampil. (3 poin)[cite: 4]

### US-43 Pengaturan toko dari admin

Sebagai admin, saya ingin mengubah data toko tanpa mengedit kode, supaya mudah diperbarui[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Halaman admin mengubah nama toko, nomor WhatsApp, jam buka, dan alamat, tersimpan di database. (4 poin)[cite: 4]
- Tombol pesan WhatsApp memakai nomor dari pengaturan ini, dengan `lib/toko.js` sebagai cadangan. (4 poin)[cite: 4]
- Halaman publik (header, footer, tentang) memakai nama dan jam buka dari database. (4 poin)[cite: 4]
- Nomor WhatsApp divalidasi, dan aksinya memeriksa login di server. (3 poin)[cite: 4]

### US-44 Kelola akun admin

Sebagai admin, saya ingin menambah admin lain, supaya pengelolaan toko bisa dibagi[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Admin bisa menambah admin baru lewat Supabase Auth. (4 poin)[cite: 4]
- Daftar admin tampil di halaman admin. (4 poin)[cite: 4]
- Admin bisa menonaktifkan atau menghapus admin lain, tapi tidak akunnya sendiri. (4 poin)[cite: 4]
- Semua aksi diperiksa di server. (3 poin)[cite: 4]

### US-45 Log aktivitas admin

Sebagai admin, saya ingin melihat riwayat perubahan, supaya tahu siapa mengubah apa[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Tambah, ubah, dan hapus produk (serta aksi admin penting) mencatat log: siapa, aksi, dan kapan. (4 poin)[cite: 4]
- Halaman admin menampilkan log terakhir. (3 poin)[cite: 4]
- Tanpa login log tidak bisa diakses. (3 poin)[cite: 4]

### US-46 Impor produk dari CSV

Sebagai admin, saya ingin memasukkan banyak produk sekaligus, supaya tidak mengetik satu per satu[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Ada form unggah CSV di admin, dengan login diperiksa di server. (4 poin)[cite: 4]
- Setiap baris divalidasi (kolom wajib, harga angka), dan baris yang salah dilaporkan beserta nomor barisnya. (4 poin)[cite: 4]
- Baris yang valid disimpan sekaligus ke database. (4 poin)[cite: 4]
- Ringkasan hasil (berhasil dan gagal) ditampilkan. (3 poin)[cite: 4]

### US-47 Atur urutan tampil produk

Sebagai admin, saya ingin mengatur urutan produk, supaya produk unggulan tampil lebih dulu[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Produk punya kolom urutan di database. (4 poin)[cite: 4]
- Admin bisa menaikkan dan menurunkan urutan produk. (3 poin)[cite: 4]
- Katalog publik mengikuti urutan tersebut. (3 poin)[cite: 4]

### US-48 Varian harga per ukuran

Sebagai pengunjung, saya ingin memilih ukuran dengan harga yang sesuai, supaya saya memesan yang tepat[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Ada tabel varian di database (produk, nama varian, harga). (4 poin)[cite: 4]
- Admin bisa mengelola varian per produk. (4 poin)[cite: 4]
- Halaman detail menampilkan pilihan varian, dan harga berubah sesuai pilihan. (4 poin)[cite: 4]
- Pesan WhatsApp memuat varian dan harga yang dipilih. (3 poin)[cite: 4]

### US-49 Halaman per kategori

Sebagai pengunjung, saya ingin membuka halaman khusus satu kategori, supaya bisa dibagikan dan mudah ditemukan[cite: 4].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Halaman `/kategori/[slug]` menampilkan produk kategori itu dari database. (4 poin)[cite: 4]
- Kategori yang tidak ada menampilkan "tidak ditemukan". (3 poin)[cite: 4]
- Nama kategori di kartu atau halaman detail tertaut ke halaman tersebut. (3 poin)[cite: 4]

### US-50 Asisten AI tanya jawab produk

Sebagai pengunjung, saya ingin bertanya tentang produk, supaya saya mendapat jawaban tanpa menunggu pemilik toko[cite: 4].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Ada kotak tanya di halaman detail produk. (4 poin)[cite: 4]
- Jawaban dari LLM dipanggil dari server, kunci tidak ada di browser, dan jawabannya hanya berdasar data produk. (4 poin)[cite: 4]
- Panjang pertanyaan dibatasi, dan error atau timeout ditangani dengan pesan yang jelas. (4 poin)[cite: 4]
- Ada pembatasan kiriman dasar agar tidak disalahgunakan. (3 poin)[cite: 4]

### US-51 Simulasi ruangan lokal

Sebagai pengunjung, saya ingin mencoba memasang produk di foto ruangan saya tanpa mengunggah foto ke server, supaya saya yakin kecocokannya dan privasi saya terjaga[cite: 2].

Bernilai 15 poin[cite: 4].

Kriteria selesai:

- Halaman simulasi menyediakan tombol "Pilih foto" (diproses lokal di browser) dan opsi "atau pakai ruangan contoh", dengan keterangan bahwa foto tidak diunggah ke server. (5 poin)[cite: 2, 4]
- Tersedia panel "Cari & pasang produk" dengan pencarian, filter, dan tombol "+ Pasang". (5 poin)[cite: 2, 4]
- Produk yang dipasang dapat digeser/diatur posisinya di kanvas secara interaktif. (5 poin)[cite: 2, 4]

### US-52 Kelola ruangan dan tanda produk

Sebagai admin, saya ingin mengatur ruangan penempatan (`Indoor`, `Outdoor`, `Indoor & outdoor`) dan tanda/badge produk (`Baru`, `Hemat`, dll.), supaya informasi katalog konsisten[cite: 1].

Bernilai 10 poin[cite: 4].

Kriteria selesai:

- Admin dapat mengelola ruangan dan tanda/badge produk serta menampilkannya pada kartu/baris produk dan ringkasan toko. (5 poin)[cite: 1]
- Semua aksi perubahan memeriksa login di server. (5 poin)[cite: 4]