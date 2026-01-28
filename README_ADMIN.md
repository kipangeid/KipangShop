# Panduan Administrator Kipang Shop

Selamat datang di panel administrasi Kipang Shop. Dokumen ini berisi panduan penggunaan fitur-fitur administrasi untuk mengelola toko online sayuran segar Anda.

## 1. Akses Admin
Untuk mengakses fitur admin, Anda harus login menggunakan akun dengan hak akses administrator.
- **URL Login:** `login.html`
- **Email Default:** `admin@kipangshop.com`
- **Password Default:** `admin`

Setelah login, navigasikan ke halaman Profil dan klik tombol "Dashboard Admin" atau akses langsung melalui `admin.html`.

## 2. Dashboard Overview
Halaman Dashboard Admin (`admin.html`) memberikan ringkasan status toko Anda, termasuk:
- Total Produk
- Total Pesanan
- Total Pelanggan
- Pendapatan (Estimasi)

## 3. Manajemen Produk
Anda dapat menambah, mengubah, dan menghapus produk dari katalog.

### Menambah Produk Baru
1. Di halaman Admin, klik tab **"Produk"**.
2. Klik tombol **"+ Tambah Produk"**.
3. Isi formulir dengan detail produk:
   - **Nama Produk:** Nama jelas (contoh: Bayam Hijau Segar)
   - **Kategori:** Pilih kategori (Sayuran Daun, Umbi-umbian, dll)
   - **Harga:** Harga jual satuan
   - **Stok:** Jumlah stok tersedia
   - **URL Gambar:** Link langsung ke gambar produk (gunakan Unsplash atau host gambar Anda sendiri)
   - **Deskripsi:** Penjelasan singkat tentang produk
4. Klik **"Simpan Produk"**.

### Mengedit Produk
1. Di daftar produk, cari produk yang ingin diubah.
2. Klik tombol **Edit** (ikon pensil).
3. Ubah informasi yang diperlukan.
4. Klik **"Update"**.

### Menghapus Produk
1. Di daftar produk, klik tombol **Hapus** (ikon sampah) pada produk yang ingin dihapus.
2. Konfirmasi penghapusan.

## 4. Manajemen Pesanan
Anda dapat melihat status pesanan yang masuk.
1. Di halaman Admin, klik tab **"Pesanan"**.
2. Daftar pesanan akan muncul dengan statusnya (Menunggu Pembayaran, Dikemas, Dikirim, Selesai).
3. Klik tombol **"Lihat Detail"** untuk melihat item yang dipesan dan alamat pengiriman.
4. Anda dapat mengubah status pesanan (misalnya dari "Dikemas" menjadi "Dikirim") melalui menu dropdown status.

## 5. Manajemen Blog
Untuk saat ini, artikel blog diatur melalui file `js/data.js`. Untuk menambah artikel:
1. Buka file `js/data.js` di text editor.
2. Cari bagian `DB_KEYS.BLOGS`.
3. Tambahkan objek artikel baru ke dalam array `initialBlogs`.

## 6. Tips Keamanan & Pemeliharaan
- **Backup Data:** Data saat ini tersimpan di `localStorage` browser. Jika cache browser dibersihkan, data akan kembali ke default (seeding awal). Untuk produksi, disarankan menghubungkan ke database backend nyata (MySQL/Firebase).
- **Gambar:** Pastikan menggunakan gambar yang memiliki lisensi komersial (seperti dari Unsplash atau foto sendiri).
- **Password:** Segera ganti password admin default jika sistem backend otentikasi nyata telah diimplementasikan.

## 7. Bantuan
Jika mengalami kendala teknis, hubungi tim pengembang atau rujuk ke dokumentasi kode di repository.
