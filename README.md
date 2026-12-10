# Invoice, Nota & Tanda Terima Maker by Agasta Studio

Aplikasi pembuat **Invoice**, **Nota**, dan **Tanda Terima (Kwitansi & Barang)** offline dengan **8 tema bentuk berbeda**, kolom **durasi sewa** (`Jumlah × Durasi × Harga`), tanda tangan & stempel digital, serta siap build untuk **Web, Windows, macOS (Intel & Apple Silicon), dan Android Google Play Store + AdMob**.

## Fitur Utama
- **3 Jenis Dokumen:** Invoice, Nota (dengan DP/sisa tagihan/kembalian & 2 tanda tangan), dan Tanda Terima (Kwitansi Uang dengan **Terbilang otomatis** + Tanda Terima Barang/Alat).
- **8 Pilihan Tema Bentuk:** Modern, Klasik Formal, Blok Header, Minimalis, Pita Samping, Kop Surat, Kartu Modular, dan Nota/Struk.
- **Kolom Durasi Sewa:** mendukung perhitungan `Jumlah × Durasi × Harga` (mis. `10 unit × 3 hari`), bisa diaktifkan/matikan per dokumen.
- **Profil & Catatan Default Otomatis:** simpan nomor rekening dan info pembayaran otomatis ke perangkat.
- **Siap Google Play Store + AdMob:** Target SDK 35 (Android 15), signed `.aab`, Banner & Interstitial AdMob, halaman `privacy-policy.html`, dan `app-ads.txt`.

## Cara Pasang AdMob & Build `.aab` untuk Google Play Store (Tanpa Terminal)
1. **Isi ID AdMob:** Edit file `android-config.json` langsung di GitHub (atau isi di menu **Profil & AdMob** dalam aplikasi lalu klik **Unduh android-config.json** dan unggah ke root repositori):
   - Ganti `admob.appId`, `admob.bannerId`, dan `admob.interstitialId` dengan ID produksi dari akun AdMob Anda.
   - Ubah `"testingMode": false` sebelum rilis ke Play Store.
   - Naikkan `versionCode` setiap kali merilis pembaruan baru di Play Console.
2. **Edit `www/app-ads.txt`:** ganti `pub-0000000000000000` dengan Publisher ID AdMob Anda.
3. **Buat Keystore (sekali seumur hidup):**
   - Buka tab **Actions → Buat Upload Keystore Play Store (Tanpa Terminal) → Run workflow**.
   - Unduh artifact `playstore-keystore-RAHASIA` (simpan file `.jks` di tempat aman, lalu hapus artifact tersebut dari GitHub!).
4. **Tambahkan 4 Secrets di GitHub (Settings → Secrets and variables → Actions → New repository secret):**
   - `ANDROID_KEYSTORE_BASE64`: isi dengan teks di dalam file `ANDROID_KEYSTORE_BASE64.txt`.
   - `ANDROID_KEYSTORE_PASSWORD`: password keystore yang Anda buat.
   - `ANDROID_KEY_ALIAS`: alias key (mis. `agasta-key`).
   - `ANDROID_KEY_PASSWORD`: sama dengan password keystore.
5. **Build `.aab` Siap Play Store:**
   - Buka tab **Actions → Build Invoice Maker → Run workflow**.
   - Unduh artifact **`android-playstore-aab`** (`app-release.aab`) lalu unggah ke **Google Play Console**.
