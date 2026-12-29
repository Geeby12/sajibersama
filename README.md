# SAJIBERSAMA — Prototype Pengadaan Makanan Massal & Pemberdayaan UMKM

> **Pesanan Terhubung. UMKM Bertumbuh. Kebaikan Tersalurkan.**

Prototype web **Milestone 1 (UI Foundation & Alur Demo Interaktif)** berbasis **Next.js App Router + TypeScript + Tailwind CSS v4**.

## Fitur yang Sudah Berjalan (Mode DEMO)
- **Public Pages:** Landing page lengkap, `/how-it-works`, `/for-buyers`, `/for-sellers`, `/login`, `/register`.
- **Buyer Area:** Dashboard, daftar RFQ, pembuatan RFQ bertahap + **Asisten Draft Teks (`MockAIProvider`)**, perbandingan penawaran interaktif dengan toggle **Harga Optimal vs Pemerataan Inklusif**, kalkulasi alokasi kolektif deterministik, rincian biaya transparan (*bukan pajak*), **Batch Spec Sheet**, kode **QR**, dan konfirmasi bukti serah terima.
- **Seller Area:** Dashboard UMKM, penemuan RFQ terbuka, kirim quotation baru (tervalidasi kapasitas), kelola status produksi batch, kode QR batch, ubah kapasitas harian, dan ringkasan pendapatan.
- **Admin Area:** Dashboard operasional, verifikasi/tolak/tangguhkan UMKM, pantau RFQ & order, manajemen komplain, **IoT Monitoring (SIMULATED DATA)** dengan grafik Recharts & tombol simulasi, pengaturan biaya layanan & ambang suhu, serta laporan dampak.
- **Demo Role Switcher:** Berpindah peran **Buyer / Seller / Admin** 1 klik dari sidebar + tombol **Reset Data Demo**.

## Batas Kejujuran Prototype
- Seluruh nama UMKM, harga, transaksi, metrik dampak, dan pembacaan sensor IoT diberi label **DEMO / SIMULASI**.
- Belum ada integrasi pembayaran live, escrow, atau klaim sertifikasi keamanan pangan.
- Data sensor IoT mencatat kondisi suhu lingkungan wadah pengiriman — bukan sertifikasi keamanan konsumsi makanan.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Roadmap Selanjutnya
- **Milestone 2:** Supabase Auth, migrasi PostgreSQL, RLS, dan onboarding profil.
- **Milestone 3:** Persistensi database RFQ & quotation + unit/permission tests.
- **Milestone 4:** Transaksi atomik SQL untuk award alokasi kolektif & storage bukti pengiriman.
- **Milestone 5:** Provider AI server-side opsional (`GEMINI_API_KEY`) dengan validasi Zod & fallback.
- **Milestone 6:** Endpoint terautentikasi `POST /api/iot/telemetry` & firmware contoh ESP32.
- **Milestone 7:** QA menyeluruh, E2E test, dan kesiapan pilot.
