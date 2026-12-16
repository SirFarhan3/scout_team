# ⚜️ ScoutFN — Scout Management Portal

> **Versi Saat Ini:** `v2.3.0` • **Status:** Aktif & Production Ready

**ScoutFN** adalah platform web modern berbasis multi-sekolah (*SaaS*) untuk membantu sekolah dan Gugusdepan Pramuka mengelola kegiatan kepramukaan secara digital — mulai dari presensi QR Code (mendukung mode *offline-first* di lapangan), manajemen anggota dan regu, sistem poin & klasemen, translasi sandi, laporan ekspor Excel, hingga asisten & generator AI khusus pembina Pramuka.

---

## 🧭 Struktur Navigasi Portal (5 Kategori Utama)

Setelah masuk, pengguna disambut **Portal Utama 5 Kategori** yang terorganisir rapi dan ramah perangkat mobile:

1. **Operasional Latihan** — Dashboard harian, Scan QR Presensi (online & offline), Klasemen Regu/Siswa, dan Master Poin.
2. **Administrasi Gudep** — Data Siswa & Kartu QR, Data Regu, Log Harian Kegiatan, serta Rekap Nilai & Ekspor Excel.
3. **Kurikulum & AI** — Database Materi + AI Lesson & Equipment Generator, serta Program Kerja Tahunan + AI Proker Generator.
4. **Scout Toolkit** — Alat bantu lapangan praktis, termasuk Translasi Sandi Pramuka (7 jenis sandi).
5. **Pengaturan & Billing** — Identitas sekolah & integrasi Telegram, manajemen akun pembina, serta paket langganan & invoice.

---

## ✨ Fitur Utama

### 1. Manajemen Gugusdepan, Multi-Sekolah & Keamanan
- Mendukung banyak sekolah/pangkalan secara terpisah dengan isolasi data penuh per sekolah.
- Registrasi sekolah mandiri dan pembagian hak akses berbasis peran (**Admin Sekolah**, **Pembina**, dan **Pembantu Pembina**).
- Ganti password dengan pencabutan sesi perangkat lain secara otomatis dan pencatatan log aktivitas keamanan.
- Pengaturan identitas sekolah dan Gugusdepan (nama sekolah, kota, nomor Gudep, NPSN, alamat, kontak) untuk kebutuhan laporan cetak & kartu anggota.
- Tampilan responsif ramah mobile (dilengkapi *Mobile Bottom Navigation* & direktori menu) serta dukungan **Mode Gelap & Terang (*Dark/Light Mode*)**.

### 2. Presensi QR Code (Online & Offline-First PWA)
- Pemindaian QR Code anggota secara cepat langsung dari kamera HP maupun laptop.
- **Mode Offline-First & Auto-Sync (PWA)**: Tetap bisa melakukan scan presensi di lapangan tanpa koneksi internet; antrean scan tersimpan lokal di perangkat (IndexedDB) tanpa menghambat scan berikutnya, lalu otomatis tersinkronisasi saat sinyal kembali dengan waktu scan asli & proteksi anti-duplikat harian.
- Absensi massal per kelas untuk input manual atau koreksi kehadiran (*Hadir, Izin, Sakit, Tidak Hadir*).
- Dashboard ringkasan kehadiran harian secara *real-time* beserta indikator status *Offline / Synced*.

### 3. Manajemen Anggota, Regu, Poin & Klasemen
- Pengelolaan data anggota (nama, kelas, NTA, regu) dilengkapi pembuatan QR Code unik dan **unduh massal kartu QR**.
- Pengelolaan regu (*Putra, Putri, Campuran*) beserta penugasan anggota dan pemantauan skor regu.
- Katalog preset **Master Poin** untuk penambahan (*reward/minigame*) dan pengurangan (*kedisiplinan*) bagi regu maupun individu.
- Klasemen **Regu Terbaik** dan **Siswa Terbaik** lengkap dengan input skor minigame dan rincian riwayat perolehan poin.

### 4. Materi Latihan, Program Kerja & Laporan
- Database materi latihan rutin beserta daftar perlengkapan/barang bawaan peserta (*wajib & opsional*).
- Pencatatan **Log Harian Kegiatan** latihan secara terstruktur per tanggal.
- Penyusunan **Program Kerja Tahunan** per golongan dan pangkalan.
- Rekapitulasi nilai, persentase kehadiran, dan predikat anggota siap **ekspor ke Excel (`.xlsx`)** resmi sekolah.

### 5. Scout Toolkit — Translasi Sandi Pramuka
Mendukung konversi dua arah (*encode & decode*) untuk **7 jenis sandi utama**:
- **Sandi Morse** *(dilengkapi audio peluit)*
- **Sandi AN** *(A = N / ROT13)*
- **Sandi AZ** *(A = Z / Atbash)*
- **Sandi Angka** *(A = 1 .. Z = 26)*
- **Sandi Koordinat** *(Merah Putih 5×5)*
- **Sandi Geser** *(Caesar)*
- **Sandi Balik Kata** *(Mirror per kata)*

### 6. Asisten & Generator AI Pramuka
- **Live Chat "Kakak Pembina AI"**: *Floating chat widget* di halaman sekolah dengan respons *streaming real-time* yang otomatis membawa konteks sekolah, Gugusdepan, kota, dan golongan — membantu ide latihan, permainan regu, tata upacara, sandi, dan kisi-kisi SKU/SKK. Riwayat obrolan tersimpan bersama untuk seluruh pembina di sekolah yang sama, dilengkapi *Quick Prompts*, mode perbesar, dan hapus riwayat.
- **AI Lesson & Equipment Generator**: Merancang susunan pertemuan, detail materi, dan daftar barang bawaan secara otomatis.
- **AI Program Kerja Generator**: Menyusun draf program kerja tahunan Gugusdepan secara otomatis.
- **Sistem Kuota AI Hybrid**: Menggabungkan kuota bawaan paket dan token *top-up* (*rollover* tidak hangus saat reset paket), lengkap dengan mekanisme *auto-refund* otomatis apabila proses generate AI gagal.

### 7. Paket Langganan, Integrasi & Panel Platform
- **4 Pilihan Paket Langganan Sekolah**:

| Paket | Durasi | Maks. Peserta | Maks. Pembina/Admin | Kuota AI Paket | Harga |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Trial** | 7 Hari | 40 | 5 | 1× generate | Gratis |
| **Basic** | 6 Bulan (180 Hari) | 100 | 7 | 3× generate | Rp 100.000 |
| **Plus** | 1 Tahun (365 Hari) | 500 | 10 | 7× generate | Rp 140.000 |
| **Pro** *(Andalan)* | 1 Tahun (365 Hari) | 1.000 | 15 | 10× generate | Rp 150.000 |

- Manajemen **Invoice & Kwitansi siap cetak**, penukaran **kode voucher/lisensi** (aktivasi paket, perpanjangan masa aktif, atau *top-up* token AI), serta pengingat masa aktif dan kuota peserta.
- Dukungan integrasi **notifikasi Webhook Bot Telegram** untuk sekolah.
- Panel **Superadmin** untuk pengelolaan seluruh sekolah, verifikasi pembayaran/invoice, penerbitan voucher, dan audit keamanan sistem.

---

## 🗺️ Roadmap Fitur Mendatang

Beberapa modul lanjutan yang telah disiapkan dalam struktur portal:
- **Administrasi Gudep**: Buku Kas & Iuran, Surat Menyurat Gudep, Laporan LPJ Kegiatan.
- **Kurikulum & AI**: Tracker SKU & SKK Digital, Bank Soal & Kuis Pramuka.
- **Scout Toolkit**: Stopwatch & Timer Pos Lomba, Panduan Simpul & Isyarat Offline, Cetak Lembar Soal Sandi PDF.

---

## 🛠️ Teknologi

- **Framework & UI**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Ant Design v6
- **Database**: Turso (libSQL / SQLite)
- **AI**: Google Gemini AI (`@google/genai` untuk Live Chat Streaming) & OpenAI-Compatible API (untuk AI Generator)
- **Offline & PWA**: Service Worker & IndexedDB untuk presensi QR offline-first
- **Utilitas**: `html5-qrcode`, `jsQR`, `qrcode`, `qrcode.react`, `xlsx-js-style`, `bcryptjs`

---

## ⚙️ Menjalankan Secara Lokal

### Prasyarat
- Node.js versi 20 atau lebih baru
- Akun/database **Turso** (libSQL)
- API Key AI (Google Gemini untuk Live Chat dan/atau endpoint OpenAI-compatible untuk Generator)

### Langkah Instalasi

1. **Install dependensi:**
   ```bash
   npm install
   ```

2. **Konfigurasi environment variable:**
   Buat file `.env.local` di root proyek dan isi variabel yang diperlukan:
   ```env
   TURSO_DATABASE_URL=libsql://your-database.turso.io
   TURSO_AUTH_TOKEN=your-turso-auth-token
   SESSION_SECRET=your-long-random-session-secret

   # Live Chat "Kakak Pembina AI" (Google Gemini)
   GEMINI_API_KEY=your-gemini-api-key

   # AI Generator (Materi & Program Kerja)
   AI_BASE_URL=https://your-ai-endpoint/v1
   AI_API_KEY=your-ai-api-key
   AI_MODEL=your-model-name
   ```

3. **Jalankan migrasi database & seed superadmin (opsional):**
   ```bash
   npm run db:migrate
   npm run db:seed-superadmin
   ```

4. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Akses aplikasi di `http://localhost:3000`.

---

## 📌 Riwayat Versi (Changelog)

### `v2.3.0` *(Terbaru)*
- Penataan ulang navigasi menjadi **Portal 5 Kategori Utama** (`Operasional Latihan`, `Administrasi Gudep`, `Kurikulum & AI`, `Scout Toolkit`, `Pengaturan & Billing`) beserta halaman sub-kategori masing-masing.
- Fitur **Presensi QR Offline-First (PWA)** dengan penyimpanan antrean lokal (IndexedDB) dan **Auto-Sync otomatis** saat internet kembali.
- Optimasi kamera QR scanner agar lebih ringan dan menampilkan hasil presensi seketika.
- Penyederhanaan modul Translasi Sandi menjadi **7 jenis sandi utama**.
- Pembaruan struktur paket langganan dengan penambahan **Paket Plus** (1 tahun, hingga 500 peserta) dan peningkatan kapasitas paket.

### `v2.2.0`
- Penambahan fitur **Live Chat "Kakak Pembina AI"** dengan respons *streaming real-time* dan riwayat obrolan bersama per sekolah.

### `v2.1.0`
- Sistem paket langganan sekolah, invoice & kwitansi siap cetak, penukaran kode voucher/lisensi, serta *top-up* kuota AI.

### `v2.0.0`
- Transformasi ke arsitektur **Multi-Sekolah (SaaS)** dengan isolasi data dan peningkatan keamanan.
- Dukungan **Mode Gelap & Terang (*Dark/Light Mode*)** serta navigasi ramah mobile.
- Penambahan modul **Translasi Sandi Pramuka** (dengan audio peluit Morse).

### `v1.0.0`
- Rilis perdana: Presensi QR Code, manajemen anggota & regu, sistem poin & klasemen ranking, materi & program kerja AI Generator, log harian, serta ekspor laporan nilai ke Excel.

---

## 📝 Lisensi

Proyek ini dikembangkan untuk mendukung digitalisasi operasional, pelatihan, dan administrasi Gugusdepan Pramuka.
