# Invoice, Nota & Tanda Terima Maker by Agasta Studio

Aplikasi pembuat **Invoice**, **Nota**, dan **Tanda Terima (Kwitansi & Barang)** 100% offline dengan **8 tema bentuk berbeda**, kolom **durasi sewa** (`Jumlah × Durasi × Harga`), tanda tangan & stempel digital, serta build otomatis untuk **Web, Windows, macOS (Intel & Apple Silicon), dan Android Google Play Store**.

## Fitur Utama
- **3 Jenis Dokumen:** Invoice, Nota (dengan DP/sisa tagihan/kembalian & 2 tanda tangan), dan Tanda Terima (Kwitansi Uang dengan **Terbilang otomatis** + Tanda Terima Barang/Alat).
- **8 Pilihan Tema Bentuk:** Modern, Klasik Formal, Blok Header, Minimalis, Pita Samping, Kop Surat, Kartu Modular, dan Nota/Struk.
- **Kolom Durasi Sewa:** mendukung perhitungan `Jumlah × Durasi × Harga` (mis. `10 unit × 3 hari`), bisa diaktifkan/matikan per dokumen.
- **Profil & Catatan Default Otomatis:** simpan nomor rekening dan info pembayaran otomatis ke perangkat.
- **Build Multi-Platform via GitHub Actions:**
  - Windows (`windows-exe`)
  - macOS Intel (`macos-intel-x64-dmg`, dibuild native di `macos-15-intel`, mendukung macOS 11–15 Intel)
  - macOS Apple Silicon (`macos-apple-silicon-arm64-dmg`, dibuild di `macos-15`)
  - Android Debug APK & Play Store Signed `.aab` (Target SDK 35, bebas iklan).

## Cara Build `.aab` untuk Google Play Store (Tanpa Terminal)
1. **Atur versi di `android-config.json`:** naikkan `versionCode` setiap kali rilis pembaruan baru di Play Console.
2. **Buat Keystore (sekali seumur hidup):**
   - Buka tab **Actions → Buat Upload Keystore Play Store (Tanpa Terminal) → Run workflow**.
   - Unduh artifact `playstore-keystore-RAHASIA` (simpan `upload-keystore.jks` di tempat aman, lalu hapus artifact tersebut dari GitHub).
3. **Tambahkan 4 Secrets di GitHub (Settings → Secrets and variables → Actions → New repository secret):**
   - `ANDROID_KEYSTORE_BASE64`: isi dengan teks di dalam file `ANDROID_KEYSTORE_BASE64.txt`.
   - `ANDROID_KEYSTORE_PASSWORD`: password keystore yang Anda buat.
   - `ANDROID_KEY_ALIAS`: alias key (mis. `agasta-key`).
   - `ANDROID_KEY_PASSWORD`: sama dengan password keystore.
4. **Jalankan Build:** buka tab **Actions → Build Invoice Maker → Run workflow**, lalu unduh artifact **`android-playstore-aab`**.
