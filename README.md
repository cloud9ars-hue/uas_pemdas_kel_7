# Kelompok_7_Rubrik_UAS

Identitas Kelompok:
Adnan Ezar Estiawan      (264140807111013)
Bernessa Elvetta Gavra   (264140807111016)
Eqtada Bilhadi Muhammad  (264140807111035)

---

## A. Profil Mitra dan Latar Belakang Usaha

Mitra yang dipilih untuk kegiatan survei dan observasi ini adalah **Ibu Nur**, seorang pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) yang bergerak di bidang kuliner tradisional, yaitu **Warung Terang Bulan Mini 28**. 

* **Lokasi Usaha:** Jalan Watu Mujur II, Malang, Jawa Timur.
* **Lama Berdiri:** ± 15 tahun (menunjukkan ketahanan dan eksistensi yang baik di tengah masyarakat sekitar).

### Skala Operasional & Keuangan Harian
| Keterangan | Nominal / Jumlah |
| :--- | :--- |
| **Modal Belanja Bahan Baku** | ± Rp200.000 / hari |
| **Omzet Kotor** | ± Rp500.000 / hari |
| **Harga Jual Produk** | Rp5.000 / pcs |
| **Rata-rata Penjualan** | ± 100 pcs / hari |


---

## B. Identifikasi Permasalahan dan Kondisi Digital Mitra

Berdasarkan hasil survei dan wawancara bersama **Ibu Nur**, ditemukan bahwa proses pencatatan pemasukan dan pengeluaran pada **Warung Terang Bulan Mini 28** masih dilakukan secara manual. Data transaksi belum dikelola menggunakan sistem digital sehingga pencatatan dan pemeriksaan transaksi masih dilakukan secara terpisah. Kondisi tersebut menjadi dasar pengembangan program yang dapat membantu proses pencatatan dan pengelolaan transaksi secara lebih terstruktur.

### Permasalahan yang Diidentifikasi
* **Pencatatan Pemasukan Manual:** Pencatatan pemasukan dari hasil penjualan masih dilakukan secara konvensional/manual.
* **Pencatatan Pengeluaran Belum Digital:** Pencatatan pengeluaran untuk kebutuhan belanja bahan baku dan operasional belum menggunakan sistem digital.
* **Data Belum Terorganisasi:** Data transaksi belum tersimpan dalam satu wadah atau sistem yang terstruktur.
* **Kesulitan Melacak Riwayat:** Pemilik usaha membutuhkan cara yang lebih praktis untuk melihat dan mencari kembali riwayat transaksi.
* **Minimnya Rekap Keuangan:** Pemilik usaha membutuhkan informasi akurat mengenai total pemasukan dan pengeluaran untuk memantau kondisi keuangan harian.

---

## C. Solusi yang Dikembangkan

Berdasarkan permasalahan dan kebutuhan tersebut, kelompok kami mengembangkan program **Web SiFlow** sebagai solusi digital sederhana untuk membantu pengelolaan pencatatan transaksi pada **Warung Terang Bulan Mini 28**.

* **Fitur Utama:** Menyediakan lima fitur inti, yaitu **pencatatan pemasukan**, **pencatatan pengeluaran**, **melihat riwayat transaksi**, **memfilter transaksi**, dan **melihat rekap transaksi**.
* **Penyimpanan Data:** Seluruh data transaksi disimpan ke dalam file **JSON** sehingga data tetap tersimpan secara permanen dan dapat dimuat kembali setiap kali program dijalankan.
* **Dampak yang Diharapkan:** Proses pencatatan transaksi menjadi lebih terstruktur dan mempermudah pemilik usaha dalam memantau arus kas tanpa harus bergantung pada pencatatan manual sepenuhnya.

## D. Cara Menjalankan Program

### Cara Menggunakan Aplikasi SiFlow terminal CLI

### 1. Buka **Terminal** di VS Code, lalu arahkan ke folder tempat `index.ts` berada (misalnya di dalam `kelompok_7_rubrik_uas`).

**Lalu jalankan kode tersebut**:
```bash
tsc index.ts --target es2020 --outDir dist

```

Cek hasil: Muncul header `=== SiFlow CLI (YYYY-MM-DD) ===` beserta daftar menu `1` sampai `5` dan `0`.

### 2. Eksplorasi Semua Fitur Menu

#### Menu `1`: Catat Pemasukan (Pilih Varian 1–5)

1. Ketik **`1`** lalu tekan **Enter**.
2. Program menampilkan daftar 5 varian:
`1. Kacang`
`2. Keju`
`3. Cokelat`
`4. Matcha`
`5. Tiramisu`
3. Ketik nomor varian (misalnya `2` untuk `Keju`), tekan **Enter**.
4. Ketik jumlah pcs (misalnya **`4`**), tekan **Enter**, maka subtotal otomatis dihitung (`4 * Rp5.000 = Rp20.000`).
5. Pilih metode bayar: ketik **`1`** (`TUNAI`) atau **`2`** (`QRIS`), tekan **Enter**.
6. *Cek hasil:* Muncul konfirmasi `Data berhasil disimpan: #1 [YYYY-MM-DD] Keju (4 pcs) = Rp20.000 [TUNAI]` dan data langsung tersimpan ke `data/siflow_data.json`.

#### Menu `2`: Catat Pengeluaran

1. Ketik **`2`** lalu tekan **Enter**.
2. Ketik nama pengeluaran/bahan (misalnya **`Tepung terigu`**), tekan **Enter**.
3. Ketik nominal pengeluaran dalam Rupiah (misalnya **`50000`**), tekan **Enter**.
4. Pilih metode bayar: ketik **`1`** (`TUNAI`) atau **`2`** (`QRIS`), tekan **Enter**.
5. *Cek hasil:* Muncul pesan tersimpan dengan jenis `PENGELUARAN` dan nominalnya masuk ke `siflow_data.json`.

#### Menu `3`: Lihat Daftar Transaksi

1. Ketik **`3`** lalu tekan **Enter**.
2. *Cek hasil:* Seluruh transaksi (baik `PEMASUKAN` maupun `PENGELUARAN`) yang sudah tercatat akan tampil berurutan per baris (`#ID | Tanggal | Jenis | Item | Jumlah | Nominal | Metode`). Jika masih kosong, muncul `[i] Belum ada transaksi.`.

#### Menu `4`: Filter Transaksi

1. Ketik **`4`** lalu tekan **Enter**.
2. Pilih salah satu jenis filter (`1`–`4`):
* **`1` (Jenis)**: Pilih `1` untuk `PEMASUKAN` atau `2` untuk `PENGELUARAN`.
* **`2` (Metode Pembayaran)**: Pilih `1` untuk `TUNAI` atau `2` untuk `QRIS`.
* **`3` (Tanggal)**: Ketik tanggal format `YYYY-MM-DD` (misalnya `2026-12-05`) atau langsung tekan **Enter** kosongkan untuk memakai tanggal hari ini.
* **`4` (Varian Rasa)**: Pilih nomor `1`–`5` sesuai daftar varian.
3. *Cek hasil:* Hanya transaksi yang cocok dengan kriteria filter yang ditampilkan; jika tidak ada yang cocok, muncul pesan `[i] Tidak ada transaksi untuk ...`.

#### Menu `5`: Rekap Harian

1. Ketik **`5`** lalu tekan **Enter**.
2. *Cek hasil:* Program menampilkan ringkasan `Total Terjual`, `Pemasukan` (rincian `TUNAI` dan `QRIS`), `Pengeluaran`, `Modal Acuan` (`Rp200.000`), dan `Selisih` (`pemasukan - (MODAL_HARIAN + pengeluaran)`).

#### Uji Validasi / Kondisi Salah (Hanya untuk Pengujian Program)

* Coba masukkan nomor menu di luar `0–5` (misalnya `9`), nomor varian di luar `1–5` (misalnya `0` atau `6`), jumlah `0` atau minus, atau nominal bukan angka.
* *Cek hasil:* Program menampilkan pesan `[!] Input tidak valid.` atau `[!] Menu tidak tersedia.` tanpa *crash*, lalu kembali ke menu utama.

### 3. Keluar dari Aplikasi

1. Di menu utama, ketik **`0`** lalu tekan **Enter**.
2. *Cek hasil:* Muncul pesan `Terima kasih. Program selesai.`, *interface* `readline` ditutup, dan prompt terminal kembali normal.
3. Data transaksi tetap aman tersimpan di file `siflow_data.json` untuk dibuka kembali pada sesi berikutnya.

### Cara Menggunakan Website SiFlow

### 1. Membuka Aplikasi & Autentikasi (`register.php` / `login.php`)

1. Jalankan Apache dan MySQL di XAMPP (atau buka URL domain *hosting* tempat **SiFlow** di *upload*), lalu akses alamat aplikasi di browser (misalnya `http://localhost/uas_pemdas_kel_7/login.php` atau `http://localhost/uas_pemdas_kel_7/`).
2. Jika belum punya akun:
* Klik tautan **Register di sini** menuju `register.php`.
* Isi **Nama Lengkap**, **Username**, **Password**, dan **Konfirmasi Password**, lalu klik **Daftar**.
3. Di halaman **Login** (`login.php`), masukkan **Username** dan **Password** yang terdaftar, lalu klik **Login**.
* *Cek hasil:* Jika berhasil, *session* pengguna aktif dan kamu diarahkan ke halaman utama **Rekap Harian** (`index.php`). Jika salah atau kosong, muncul pesan peringatan error.


### 2. Eksplorasi Fitur di Menu Navigasi (`navbar.php`)
Di bagian atas halaman tersedia navigasi menuju tiga halaman utama dan tombol keluar:

#### A. Transaksi Penjualan (`transaksi.php`) — Catat Pemasukan & Filter

1. Klik menu **Transaksi Penjualan** di *navbar*.
2. **Input Transaksi Penjualan**:
* Pilih **Pilihan Topping** (`Keju`, `Cokelat`, `Kacang`, `Matcha`, atau `Tiramisu`).
* Masukkan **Jumlah (pcs)** (harga satuan acuan `Rp5.000` / pcs).
* Pilih **Metode Pembayaran** (`Tunai` / `TUNAI` atau `QRIS`).
* Pilih **Tanggal** (bawaan tanggal hari ini), lalu klik **Simpan Transaksi**.
* *Cek hasil:* Muncul notifikasi sukses beserta subtotal yang otomatis terhitung, dan baris baru tampil di tabel **Daftar & Filter Transaksi Penjualan**.
3. **Filter Transaksi Penjualan**:
* Atur satu atau kombinasi filter: **Filter Tanggal**, **Filter Metode Pembayaran** (`Semua Metode`, `Tunai`, `QRIS`), atau **Filter Topping** (`Semua Topping` atau topping tertentu).

* Klik **Terapkan Filter** untuk menyaring tabel, atau klik **Reset Filter** untuk menampilkan semua data kembali.

#### B. Pengeluaran Bahan (`pengeluaran.php`) — Catat Pengeluaran Harian & Bulanan

1. Klik menu **Pengeluaran Bahan** di *navbar*.
2. **Input Pengeluaran Bahan**:
* Isi **Keterangan Bahan yang Dibeli** (misalnya tepung terigu, keju, gas, atau kemasan).
* Pilih **Tanggal** dan isi **Harga / Nominal (Rp)**.
* Pilih **Masuk ke Kategori**:
* **Modal Harian**: dihitung penuh sebagai beban di tanggal tersebut.
* **Modal Bulanan**: kotak info otomatis menampilkan estimasi pembagian per hari berdasarkan jumlah hari pada bulan di tanggal terpilih.
* Klik **Simpan Pengeluaran**.
* *Cek hasil:* Data masuk ke tabel **Daftar Pengeluaran Bahan** lengkap dengan kategori dan perhitungan modal harian otomatisnya.

#### C. Rekap Harian (`index.php`) — Pantau Ringkasan & Selisih Kas

1. Klik menu **Rekap Harian** di *navbar*.
2. Pilih **Filter Tanggal Rekap** lalu klik **Tampilkan** untuk melihat rekap tanggal tertentu.
3. Periksa empat kartu statistik utama dan rincian di bawahnya:
* **Total Terjual** (akumulasi pcs pada tanggal terpilih).
* **Total Pemasukan** (total nominal beserta rincian **Tunai** dan **QRIS**).
* **Beban Modal Harian Efektif** (gabungan pengeluaran **Modal Harian** pada tanggal tersebut + **Porsi Bulanan** dari total **Modal Bulanan** bulan terkait dibagi jumlah hari dalam bulan itu).
* **Selisih (Pemasukan - Modal Harian)** serta penjelasan **Rincian Porsi Modal Bulanan**.


### 3. Keluar dari Aplikasi (`logout.php`)

1. Klik tombol **Keluar** di pojok kanan atas *navbar*.
2. Konfirmasi dialog (`OK`), maka *session* akan dihapus (`session_destroy()`) dan kamu kembali ke halaman **Login** (`login.php`).
