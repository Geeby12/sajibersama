import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-emerald-900/10 bg-emerald-950 text-emerald-100/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-3 md:col-span-2">
          <BrandLogo inverted />
          <p className="max-w-md text-sm leading-relaxed text-emerald-100/75">
            Pesanan Terhubung. UMKM Bertumbuh. Kebaikan Tersalurkan.
            Platform pengadaan makanan massal berbasis permintaan (RFQ) untuk Ramadan maupun
            kebutuhan konsumsi sepanjang tahun di wilayah Bekasi dan sekitarnya.
          </p>
          <p className="text-xs text-gold-400/90">
            Catatan: Versi ini adalah prototype kompetisi. Seluruh nama UMKM, transaksi, dan
            data sensor yang tampil menggunakan label DEMO / SIMULASI.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-white">Navigasi</h3>
          <ul className="space-y-2 text-emerald-100/75">
            <li><Link href="/how-it-works" className="hover:text-white">Cara Kerja</Link></li>
            <li><Link href="/for-buyers" className="hover:text-white">Untuk Buyer</Link></li>
            <li><Link href="/for-sellers" className="hover:text-white">Untuk UMKM</Link></li>
            <li><Link href="/login" className="hover:text-white">Masuk / Daftar</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-white">Akses Demo Peran</h3>
          <ul className="space-y-2 text-emerald-100/75">
            <li><Link href="/buyer/dashboard" className="hover:text-white">Dashboard Buyer</Link></li>
            <li><Link href="/seller/dashboard" className="hover:text-white">Dashboard Seller (UMKM)</Link></li>
            <li><Link href="/admin/dashboard" className="hover:text-white">Dashboard Admin</Link></li>
            <li><Link href="/admin/iot" className="hover:text-white">Monitoring IoT (Simulasi)</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-emerald-100/60 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2027 SAJIBERSAMA — Nama kerja prototype kompetisi (belum divalidasi merek).</p>
          <p>Milestone 1 · UI Foundation & Alur Demo Interaktif</p>
        </div>
      </div>
    </footer>
  );
}
