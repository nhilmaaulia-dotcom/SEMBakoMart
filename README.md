# SEMBakoMart - Aplikasi Pengelolaan Toko Sembako

> Tugas Ujian Akhir Semester (UAS) - **Pemrograman Web 1**
> Program Studi Sistem Informasi, Semester 5
> Universitas Pamulang Kampus Serang
> Tahun Akademik 2026/2027

---

## 1. Deskripsi Aplikasi

**SEMBakoMart** adalah aplikasi website pengelolaan inventaris dan penjualan
untuk toko sembako. Aplikasi ini membantu pemilik atau pengelola toko dalam:

- Mencatat produk kebutuhan pokok.
- Mengelola stok barang.
- Melakukan transaksi penjualan.
- Menghitung total belanja dan uang kembalian.
- Melihat laporan dan riwayat penjualan.

Aplikasi dibangun **tanpa backend / database** — seluruh data disimpan secara
lokal di browser menggunakan **LocalStorage**, sehingga data tetap tersimpan
meskipun halaman dimuat ulang selama browser tidak menghapus penyimpanan.

---

## 2. Daftar Fitur

| No | Fitur              | Penjelasan                                                                 |
|----|--------------------|----------------------------------------------------------------------------|
| 1  | Dashboard Toko     | Ringkasan total produk, total stok, jumlah transaksi, dan total pendapatan.|
| 2  | Manajemen Produk   | Tambah, tampilkan, edit, dan hapus data produk sembako (CRUD).             |
| 3  | Manajemen Stok     | Mengelola jumlah persediaan dan memperbarui stok otomatis setelah transaksi.|
| 4  | Pencarian Produk   | Mencari produk berdasarkan nama / kategori (jQuery live filter).           |
| 5  | Transaksi Penjualan| Memilih produk, menentukan jumlah, dan memasukkan ke keranjang belanja.    |
| 6  | Kalkulasi Pembayaran| Menghitung subtotal, total belanja, dan uang kembalian otomatis.           |
| 7  | Laporan Penjualan  | Menampilkan riwayat transaksi dan ringkasan pendapatan.                    |

---

## 3. Teknologi yang Digunakan

- **HTML5** (Semantic HTML)
- **CSS3** (Responsive Web Design dengan media query)
- **JavaScript Vanilla** (ES5/ES6 — function, selection, looping, object)
- **jQuery 3.7.1** (untuk fitur pencarian live pada halaman Produk & Laporan)
- **LocalStorage** browser untuk menyimpan data produk dan transaksi

Tidak menggunakan framework JavaScript (React/Vue/Angular) dan tidak
membutuhkan backend/database — sesuai ketentuan UAS.

---

## 4. Struktur Folder

```
SEMBakoMart/
├── index.html          # Halaman Dashboard
├── produk.html         # Halaman Manajemen Produk
├── transaksi.html      # Halaman Transaksi Penjualan
├── laporan.html        # Halaman Laporan Penjualan
├── css/
│   └── style.css       # Seluruh styling aplikasi
├── js/
│   ├── script.js       # Helper umum + dashboard + localStorage
│   ├── produk.js       # CRUD produk + pencarian jQuery
│   ├── transaksi.js    # Keranjang, pembayaran, kalkulasi
│   └── laporan.js      # Riwayat transaksi + ringkasan
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

---

## 5. Cara Menjalankan Aplikasi

1. Ekstrak file ZIP ke folder mana pun di komputer Anda.
2. Buka folder hasil ekstrak (`SEMBakoMart/`).
3. Buka file **`index.html`** dengan browser modern
   (Google Chrome, Mozilla Firefox, atau Microsoft Edge).
   - Klik kanan `index.html` → *Open with* → pilih browser.
   - Atau drag-and-drop file `index.html` ke jendela browser.
4. Aplikasi siap digunakan. Navigasi tersedia di navbar atas.

> Catatan: Karena jQuery dimuat melalui CDN, pastikan komputer terhubung
> ke internet saat pertama kali membuka halaman **Produk** dan **Laporan**
> agar fitur pencarian jQuery berfungsi. Halaman lain berjalan offline penuh.

---

## 6. Penjelasan Penggunaan LocalStorage

Aplikasi menyimpan dua jenis data di LocalStorage browser:

| Kunci               | Isi                          | Lokasi Pengelolaan |
|---------------------|------------------------------|--------------------|
| `sembako_produk`    | Array objek produk sembako   | `js/script.js`     |
| `sembako_transaksi` | Array objek riwayat transaksi| `js/script.js`     |

Fungsi helper yang digunakan:

- `ambilProduk()` — mengambil data produk dari LocalStorage (jika belum ada, otomatis diisi 12 data awal).
- `simpanProduk(arr)` — menyimpan array produk ke LocalStorage.
- `ambilTransaksi()` — mengambil data transaksi dari LocalStorage.
- `simpanTransaksi(arr)` — menyimpan array transaksi ke LocalStorage.

Data tetap tersimpan meskipun browser ditutup dan dibuka kembali, selama
pengguna tidak menghapus data situs / cache browser. Tombol **Reset Data Awal**
di halaman Produk dapat mengembalikan data produk ke kondisi awal.

---

## 7. Penjelasan Alur Transaksi

1. Buka halaman **Transaksi**.
2. Pilih produk dengan mengklik kartu produk.
3. Masukkan jumlah pembelian pada modal yang muncul → klik **Tambah**.
   - Sistem memeriksa ketersediaan stok (validasi: jumlah tidak boleh melebihi stok).
4. Produk masuk ke keranjang belanja. Ulangi untuk produk lain.
5. Sistem menghitung **subtotal** tiap produk (`harga × jumlah`) dan **total belanja**.
6. Masukkan nominal **Uang Pembayaran**.
7. Sistem menghitung **kembalian** otomatis (`bayar − total`).
8. Klik **Proses Pembayaran**.
   - Validasi: pembayaran tidak boleh kurang dari total belanja.
9. Jika valid, transaksi disimpan ke LocalStorage.
10. Stok produk otomatis **berkurang** sesuai jumlah yang terjual.
11. Riwayat transaksi dapat dilihat di halaman **Laporan**.

Transaksi **tidak dapat diproses** jika:
- Keranjang kosong.
- Stok produk tidak mencukupi.
- Uang pembayaran kurang dari total belanja.

---

## 8. Implementasi Materi Kuliah

| Materi        | Implementasi |
|---------------|--------------|
| **Function**  | `tambahProduk`, `editProduk`, `hapusProduk`, `hitungTotal`, `prosesPembayaran` |
| **Selection** | Validasi stok (if stok <= 10), validasi pembayaran (if bayar < total) |
| **Looping**   | `for` untuk menampilkan tabel produk, keranjang, dan riwayat transaksi |
| **Object**    | Objek produk (`{id, nama, kategori, ...}`) dan objek transaksi (`{id, waktu, item, total, ...}`) |
| **DOM**       | Manipulasi tabel produk, kartu dashboard, keranjang, ringkasan laporan |
| **EventListener** | `click` pada tombol, `submit` pada form, `input` pada pencarian & nominal bayar, `keyup` jQuery |
| **jQuery**    | Pencarian live pada tabel Produk (`produk.js`) dan Laporan (`laporan.js`) |
| **Validasi Form** | Field wajib diisi, harga jual > harga beli, angka tidak negatif, stok & pembayaran divalidasi |

---

## 9. Hak Cipta

© 2026 SEMBakoMart. Dibuat sebagai tugas individu UAS Pemrograman Web 1,
Universitas Pamulang Kampus Serang.
