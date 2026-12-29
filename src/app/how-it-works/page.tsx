import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Badge, Card } from "@/components/ui/primitives";

const STEPS = [
  {
    n: "01",
    role: "Buyer",
    title: "Buat Permintaan Pesanan (RFQ)",
    body: "Tentukan jumlah paket, spesifikasi menu, anggaran maksimal, jadwal, dan lokasi. Bisa gunakan form bertahap atau asisten parser teks (wajib dikonfirmasi buyer).",
  },
  {
    n: "02",
    role: "Seller UMKM",
    title: "Ajukan Penawaran (Quotation)",
    body: "UMKM terverifikasi yang melayani lokasi dan tanggal tersebut mengirim penawaran berisi menu, harga/unit, kapasitas yang sanggup dipenuhi, dan ongkir.",
  },
  {
    n: "03",
    role: "Sistem + Buyer",
    title: "Bandingkan & Susun Alokasi Kolektif",
    body: "Sistem memeriksa hard constraints (kapasitas, verifikasi, tanggal, wilayah, anggaran, kemasan) dan menampilkan rekomendasi tunggal atau kolektif lengkap dengan alasannya.",
  },
  {
    n: "04",
    role: "Buyer",
    title: "Setujui Biaya Transparan & Buat Order",
    body: "Subtotal makanan, ongkir per seller, dan biaya layanan platform (bukan pajak) ditampilkan terpisah sebelum konfirmasi.",
  },
  {
    n: "05",
    role: "Seller + Admin",
    title: "Produksi, Batch QR & Log Suhu Simulasi",
    body: "UMKM memproduksi sesuai Lembar Spesifikasi Standar Kolektif, mencatat kode batch, memperbarui status produksi, dan menampilkan data IoT berlabel DEMO/SIMULASI.",
  },
  {
    n: "06",
    role: "Buyer",
    title: "Bukti Serah Terima & Ringkasan Dampak",
    body: "Pengiriman dikonfirmasi melalui catatan/kode penerima tanpa membuka data sensitif. Order selesai memperbarui ringkasan dampak pemberdayaan UMKM.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-3 text-center">
          <Badge variant="emerald">Alur End-to-End</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Cara Kerja SAJIBERSAMA
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-foreground-muted sm:text-base">
            Dari satu kebutuhan pengadaan massal menjadi peluang nyata bagi banyak UMKM kuliner
            lokal dengan kontrol penuh di tangan buyer.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {STEPS.map((s) => (
            <Card key={s.n} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl font-extrabold text-gold-600">{s.n}</span>
                <Badge variant="neutral">{s.role}</Badge>
              </div>
              <h2 className="text-base font-bold text-foreground">{s.title}</h2>
              <p className="text-sm leading-relaxed text-foreground-muted">{s.body}</p>
            </Card>
          ))}
        </div>

        <Card className="flex flex-col items-start justify-between gap-4 border-emerald-200 bg-emerald-50 p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4" />
              Siap mencoba seluruh siklus dengan data DEMO?
            </p>
            <p className="text-xs text-emerald-900/80">
              Gunakan fitur Switch Peran Demo di sidebar untuk berpindah antara Buyer, Seller, dan Admin.
            </p>
          </div>
          <Link
            href="/buyer/quotes/rfq-demo-001"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-emerald-900 px-5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Lihat Simulasi 500 Paket
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
