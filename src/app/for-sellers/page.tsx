import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Badge, Card } from "@/components/ui/primitives";

const BENEFITS = [
  "Menerima permintaan pesanan yang cocok dengan lokasi layanan, menu, dan kapasitas harian Anda.",
  "Dapat berpartisipasi dalam pesanan besar secara kolektif tanpa harus investasi dapur raksasa.",
  "Mode Pemerataan Inklusif memberi kesempatan lebih adil bagi UMKM mikro terverifikasi.",
  "Tidak sekadar perang harga — keandalan, ketepatan waktu, dan kecocokan menu ikut dinilai.",
  "Catatan batch, status produksi, dan ringkasan pendapatan tersimpan rapi di satu tempat.",
  "Peluang pesanan berulang sepanjang tahun untuk rapat, seminar, komunitas, dan acara kantor.",
];

export default function ForSellersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <Badge variant="emerald">Untuk UMKM Kuliner</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tumbuh Bersama Pesanan Massal Tanpa Kehilangan Kendali Kapasitas
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-foreground-muted sm:text-base">
            Cocok untuk katering rumahan, produsen nasi box, snack box, dan UMKM kuliner lokal
            di Bekasi yang ingin menjangkau pembeli institusional maupun komunitas.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <Card key={b} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <p className="text-sm text-foreground">{b}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/register?role=SELLER"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Daftar sebagai UMKM
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/seller/dashboard"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-surface px-5 text-sm font-semibold text-foreground hover:bg-surface-muted"
          >
            Buka Dashboard Seller (Demo)
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
