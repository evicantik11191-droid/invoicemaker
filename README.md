# Invoice Maker by Agasta Studio

Aplikasi pembuat invoice offline (data tersimpan di perangkat). Satu kode sumber (`www/index.html`) dibungkus untuk tiga platform.

Fitur: profil bisnis + logo, nomor invoice otomatis, item/jumlah/harga, pajak, diskon, multi mata uang (IDR, USD, EUR, SGD, MYR), status lunas/belum, daftar invoice, duplikat, cetak/simpan PDF, ekspor-impor cadangan JSON.

## Coba cepat
Buka `www/index.html` di browser. Tidak perlu instalasi.

## Jadikan website (gratis, tanpa hosting sendiri)
Aplikasi ini adalah halaman web statis (folder `www`), jadi bisa langsung online lewat **GitHub Pages**:
1. Di repositori GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
2. Jalankan workflow **Publikasi website (GitHub Pages)** (tab Actions > Run workflow), atau cukup push perubahan ke `main`.
3. Alamat website muncul di hasil run tersebut, biasanya `https://NAMA-AKUN.github.io/NAMA-REPO/`.
4. Buka alamat itu di HP atau komputer. Di Chrome/Edge pilih **Instal aplikasi** / **Tambahkan ke layar utama** supaya terpasang seperti aplikasi dan bisa dipakai offline.

Catatan penting:
- GitHub Pages gratis hanya untuk repositori **publik** (kode terlihat orang lain, tapi data invoice tidak pernah ada di repositori).
- Data invoice, logo, stempel, dan tanda tangan disimpan di **browser masing-masing perangkat** (tidak ada server). Data di HP dan di laptop tidak otomatis sama, dan menghapus data browser akan menghapusnya. Rutin pakai **Ekspor cadangan** di halaman Daftar.
- Domain sendiri (misalnya `invoice.namaanda.com`) bisa dipasang nanti lewat Settings > Pages > Custom domain.

## Build otomatis lewat GitHub (disarankan)
Tidak perlu Windows, Mac, atau Android Studio sendiri.
1. Buat repositori baru di github.com, lalu unggah seluruh isi folder ini (termasuk folder `.github`).
2. Buka tab **Actions** > **Build Invoice Maker** > **Run workflow**. Tunggu sekitar 10-20 menit.
3. Setelah selesai, buka run tersebut. Di bagian **Artifacts** ada `windows-exe`, `macos-dmg`, dan `android-apk`.
4. Alternatif: beri tag versi (`git tag v1.0.0 && git push --tags`), maka file otomatis muncul di halaman **Releases**.

Catatan: APK hasil workflow adalah build *debug* (bisa dipasang langsung di HP, aktifkan "install dari sumber tidak dikenal"). Untuk Play Store perlu signed release build. Aplikasi Windows dan Mac belum ditandatangani, jadi muncul peringatan keamanan saat pertama dibuka.

## Logo, stempel, dan tanda tangan
Di halaman **Buat Invoice**, bagian 4:
- **Unggah** gambar (PNG transparan paling bagus), atau **Gambar** tanda tangan langsung dengan jari/stylus/mouse.
- **Transparankan latar** menghapus latar putih dari foto/scan stempel atau tanda tangan.
- Atur ukuran dengan slider dan tampil/sembunyikan per invoice. Nama dan jabatan penandatangan diisi di bagian yang sama.
Gambar tersimpan di perangkat dan dipakai di semua invoice. Warna tema invoice juga bisa diganti per invoice.

## Windows (.exe, Windows 10/11)
Build **harus dijalankan di Windows** (atau CI Windows).
1. Install Node.js LTS dari nodejs.org
2. Di folder proyek:
   ```
   npm install
   npm run build:win
   ```
3. Installer ada di `dist/` (file `Invoice Maker Setup 1.0.0.exe`).

## macOS (macOS 15+)
Build **harus dijalankan di Mac**.
1. Install Node.js LTS
2. Di folder proyek:
   ```
   npm install
   npm run build:mac
   ```
3. File `.dmg` ada di `dist/`.
Catatan: tanpa Apple Developer ID, macOS akan memberi peringatan saat pertama dibuka (klik kanan > Open). Untuk distribusi publik perlu code signing dan notarization.

## Android (.apk)
Butuh Node.js, **Android Studio**, dan JDK 17 (sudah termasuk di Android Studio).
1. `npm install`
2. `npx cap add android`
3. `npx cap sync android`
4. `npx cap open android` lalu di Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**
5. APK ada di `android/app/build/outputs/apk/debug/`.
Untuk rilis ke Play Store, buat signed build (Build > Generate Signed Bundle / APK).

### Cetak dan cadangan di Android
- Tombol **Cetak / PDF** memanggil plugin kecil `PrintPlugin` (`android-plugin/PrintPlugin.java`) yang membuka dialog cetak bawaan Android (pilih "Simpan sebagai PDF" atau printer). Plugin dipasang otomatis oleh `scripts/patch-android.js` (dijalankan workflow GitHub). Jika build manual, jalankan `npm run cap:add-android` (bukan `npx cap add android` saja).
- **Ekspor cadangan** di Android memakai `@capacitor/filesystem` + `@capacitor/share` (muncul menu bagikan).
- Kode Android ini belum diuji pada perangkat sungguhan. Jika build gagal atau tombol cetak tidak bereaksi, kirim log/pesan error-nya.

## Ikon & nama
Logo ada di `assets/logo.svg`. Ikon sudah disiapkan:
- Windows: `build/icon.ico`; Mac: `build/icon.png` (1024 px, dikonversi otomatis jadi .icns oleh electron-builder).
- Android: `assets/icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png`. Workflow GitHub membuat semua ukuran ikon Android otomatis lewat `capacitor-assets`. Build manual: `npx capacitor-assets generate --android`.
Untuk mengganti logo, ganti file-file tersebut dengan desain Anda (nama file tetap sama, ukuran 1024 px untuk ikon dan 2732 px untuk splash). Nama paket (`appId`) adalah `com.agastastudio.invoicemaker`; ubah di `package.json` dan `capacitor.config.json` jika perlu.
