import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Badge, Card } from "@/components/ui/primitives";

const BENEFITS = [
  "Satu formulir RFQ untuk menerima banyak penawaran UMKM lokal yang relevan.",
  "Perbandingan adil berbasis harga, menu, kapasitas, jadwal, lokasi, dan rekam jejak.",
  "Rekomendasi pemenuhan kolektif jika satu UMKM tidak cukup kapasitas.",
  "Lembar Spesifikasi Standar Kolektif agar porsi, lauk, dan kemasan seragam.",
  "Rincian biaya layanan transparan (bukan pajak) sebelum konfirmasi pesanan.",
  "Timeline status dan bukti serah terima yang rapi untuk pertanggungjawaban donatur/institusi.",
];

export default function ForBuyersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <Badge variant="gold">Untuk Buyer</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pengadaan Konsumsi Massal yang Lebih Tenang dan Akuntabel
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-foreground-muted sm:text-base">
            Dirancang untuk pengurus masjid, donatur, panitia kegiatan, komunitas, kampus, dan
            kantor yang membutuhkan konsumsi jumlah besar dengan proses yang transparan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <Card key={b} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800" />
              <p className="text-sm text-foreground">{b}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/buyer/requests/new"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Buat Permintaan Pesanan
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/buyer/dashboard"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-surface px-5 text-sm font-semibold text-foreground hover:bg-surface-muted"
          >
            Buka Dashboard Buyer (Demo)
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
