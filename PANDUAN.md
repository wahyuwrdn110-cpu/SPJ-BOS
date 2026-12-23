# Panduan SPJ BOSP (versi Firebase)

Aplikasi untuk menyusun berkas SPJ dari BKU. Ini alat bantu: pencatatan resmi tetap di ARKAS.

## A. Isi paket
| File | Fungsi |
|---|---|
| index.html | Aplikasi |
| firebase-config.js | Alamat proyek Firebase (wajib diisi) |
| firestore.rules | Aturan keamanan data |
| firebase.json | Pengaturan Firebase Hosting |
| manifest.json, sw.js, icon-*.png | Agar bisa dipasang di layar HP |

## B. Menyiapkan Firebase (sekali saja)
Konfigurasi web project `spj-bos-e6868` sudah diisi pada `firebase-config.js`. Jika memakai project lain, ganti nilai pada file tersebut dari **Firebase Console > Project settings > Your apps > Web**.

1. Buka console.firebase.google.com, masuk dengan akun Google, klik **Add project**, beri nama. Analytics tidak diperlukan.
2. Menu **Authentication** > Get started > Sign-in method > **Email/Password** > Enable > Save.
3. Tab **Users** > **Add user**: isi email bendahara dan kata sandi (minimal 8 karakter).
4. **Authentication > Settings > User actions**: matikan **Enable create (sign-up)**.
5. Menu **Firestore Database** > **Create database** > pilih lokasi terdekat (misalnya Jakarta) > **production mode**.
6. Tab **Rules**: hapus isinya, tempel isi firestore.rules, klik **Publish**.
7. Pastikan **Project settings** (ikon gerigi) > **Your apps** > aplikasi web menunjukkan project `spj-bos-e6868`. Nilai `apiKey`, `authDomain`, `projectId`, dan `appId` sudah dicocokkan pada `firebase-config.js`.

## C. Menayangkan aplikasi (pilih salah satu)
### Cara 1: GitHub Pages
1. Buat repository (Public untuk akun gratis).
2. **Add file > Upload files**: unggah semua file paket, lalu Commit.
3. **Settings > Pages > Deploy from a branch > main > / (root) > Save**.
4. Tunggu beberapa menit sampai link muncul.
5. Di Firebase: **Authentication > Settings > Authorized domains > Add domain**, isi NAMAUSER.github.io.

### Cara 2: Firebase Hosting (perlu Node.js di komputer)
Buka terminal di folder paket, lalu jalankan:

    npm install -g firebase-tools
    firebase login
    firebase use --add
    firebase deploy

### Memasang di HP
Buka link di Chrome > menu titik tiga > **Tambahkan ke layar utama**. Di iPhone: Safari > Bagikan > Add to Home Screen.

## D. Cara pakai
### 1. Masuk
Saat halaman dibuka, akan tampil halaman masuk terlebih dahulu. Isi email dan kata sandi akun Firebase yang terdaftar, lalu klik **Masuk**. Aplikasi utama baru terbuka setelah autentikasi berhasil. Jika sudah login, Firebase dapat mempertahankan sesi pada browser.

### 2. Data sekolah
Isi pemda, dinas, sekolah, alamat, kota, kepala sekolah, bendahara, NIP, dan sumber dana. Unggah dua logo (masing-masing di bawah 200 KB).

### 3. Unggah BKU
- Format .xlsx, .xls, atau .csv. Foto dan PDF tidak bisa dibaca.
- Harus ada judul kolom **Uraian**, serta Debet/Penerimaan dan Kredit/Pengeluaran. Tanggal dan No. Bukti sebaiknya ada.
- Kalau kolom tidak dikenali, pilih sendiri lalu klik **Baca transaksi**.
- Periksa tanda bahwa total sama dengan baris Saldo Akhir (bila baris itu ada).

### 4. Cek jenis
- Pilih bulan, lalu betulkan jenis belanja tiap transaksi.
- Centang SIPLah bila dibeli lewat SIPLah.
- Isi daftar peserta atau penerima bila tabelnya muncul (bisa tempel dua kolom dari Excel).
- Klik **Buat semua berkas**.

### 5. Cetak SPJ
- Saring menurut **Bulan** dan **Jenis berkas**.
- Lengkapi bagian kuning sesuai nota asli.
- Tekan Ctrl+P (atau menu Cetak di HP), pilih kertas A4, lalu cetak atau simpan PDF.

### 6. Simpan dan buka arsip
- Isi **Nama arsip** (contoh: BKU 2026-02), klik **Simpan**. Nama yang sama akan menimpa arsip lama.
- Untuk melanjutkan: pilih di **Arsip tersimpan**, klik **Buka**.
- **Simpan dulu** sebelum membuat ulang berkas, karena isian kuning dibuat baru.
- Foto dokumentasi **tidak ikut tersimpan**.

## E. Berkas menurut jenis belanja
Semua belanja: ceklis lampiran dan kuitansi. Semua bulan: rekapitulasi BKU.
| Jenis | Tambahan |
|---|---|
| ATK, peralatan, barang lain | Surat pesanan, berita acara |
| Makan minum rapat | Surat pesanan, berita acara, undangan, daftar hadir, notulen, dokumentasi |
| Pemeliharaan | Surat pesanan, berita acara, dokumentasi sebelum dan sesudah |
| Listrik, air, internet | Ceklis tagihan dan bukti bayar |
| Honor | Daftar penerima |
| Transport | Daftar terima, surat tugas, laporan perjalanan |
| Pajak, mutasi kas, penerimaan | Lembar bukti masing-masing |

Transaksi SIPLah: surat pesanan dan berita acara diunduh dari SIPLah. Daftar lampiran ini bersifat umum, cocokkan dengan ketentuan dinas. Nota dan bukti bayar harus asli.

## F. Masalah yang sering terjadi
| Gejala | Penyelesaian |
|---|---|
| Belum tersambung | Isi firebase-config.js, unggah ulang |
| Gagal: auth/invalid-credential | Email atau sandi salah |
| Gagal: auth/unauthorized-domain | Tambahkan domain (bagian C) |
| Missing or insufficient permissions | Publish ulang firestore.rules |
| Data terlalu besar | Perkecil logo |
| Kolom Uraian tidak ditemukan | BKU harus di lembar pertama Excel |
| Perubahan belum muncul | Muat ulang halaman, tunggu beberapa menit |

## G. Keamanan
- Satu akun per orang; jangan membagikan sandi.
- Klik **Keluar** setelah memakai komputer bersama.
- Jangan unggah file BKU atau data sekolah ke GitHub.
- apiKey Firebase memang terlihat di kode; data dilindungi oleh login dan firestore.rules, jadi jangan longgarkan aturannya.
- Simpan juga PDF hasil cetak sebagai cadangan.
