import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Thermometer,
  Users,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Badge, Card, DemoBadge } from "@/components/ui/primitives";

const HOW_BUYER = [
  {
    step: "01",
    title: "Tulis Kebutuhan Sekali Saja",
    desc: "Masukkan jumlah paket, menu, anggaran maksimal, lokasi Bekasi, dan jadwal. Bisa lewat form bertahap atau deskripsi singkat dengan bantuan draft terstruktur.",
  },
  {
    step: "02",
    title: "Bandingkan Penawaran UMKM",
    desc: "UMKM lokal yang sesuai area dan jadwal mengajukan quotation. Bandingkan harga, kapasitas, lokasi, kemasan, dan alasan kecocokan secara transparan.",
  },
  {
    step: "03",
    title: "Pilih Tunggal atau Kolektif",
    desc: "Jika 1 UMKM belum cukup kapasitas, sistem menyarankan pembagian kolektif terukur (mis. 200 + 150 + 150) — keputusan akhir tetap di tangan Anda.",
  },
  {
    step: "04",
    title: "Pantau & Terima Bukti Serah Terima",
    desc: "Ikuti timeline produksi, batch QR, rincian biaya layanan yang jelas, dan konfirmasi bukti pengiriman tanpa membuka data pribadi penerima.",
  },
];

const HOW_SELLER = [
  {
    title: "Akses Pesanan Skala Besar",
    desc: "Tidak perlu kapasitas 500 box sendirian. UMKM mikro bisa berkolaborasi memenuhi porsi sesuai kemampuan dapur.",
  },
  {
    title: "Peluang Lebih Adil",
    desc: "Mode Pemerataan Inklusif membantu UMKM mikro terverifikasi yang jarang kebagian pesanan besar agar tetap bertumbuh.",
  },
  {
    title: "Jadwal & Kapasitas Terkendali",
    desc: "Hanya ajukan penawaran pada RFQ yang cocok dengan lokasi layanan, menu, dan kapasitas harian yang Anda atur sendiri.",
  },
];

const FAQS = [
  {
    q: "Apa bedanya SAJIBERSAMA dengan katalog makanan biasa?",
    a: "Alurnya dimulai dari kebutuhan buyer (Request for Quotation / RFQ). Buyer membuat satu permintaan lengkap, lalu UMKM relevan mengajukan penawaran yang bisa dibandingkan atau digabungkan secara kolektif.",
  },
  {
    q: "Apakah platform hanya untuk Ramadan?",
    a: "Tidak. Ramadan (buka puasa & sahur) adalah momentum awal. Sepanjang tahun, SAJIBERSAMA melayani konsumsi rapat kantor, seminar kampus, kegiatan komunitas, dan kebutuhan institusi lainnya.",
  },
  {
    q: "Bagaimana jika 3 UMKM memasak untuk 1 pesanan kolektif?",
    a: "Setiap order kolektif dilengkapi Lembar Spesifikasi Standar Kolektif (porsi, menu, kemasan, alergi, dan batas jam matang) serta kode batch terpisah untuk memudahkan pengecekan panitia.",
  },
  {
    q: "Apakah AI memilih pemenang penawaran secara otomatis?",
    a: "Tidak. AI hanya membantu merapikan draft RFQ dan menjelaskan alasan kecocokan. Perhitungan harga, kapasitas, dan anggaran dilakukan oleh kode deterministik — keputusan akhir selalu membutuhkan persetujuan buyer.",
  },
  {
    q: "Apakah data sensor suhu IoT menjamin makanan aman dimakan?",
    a: "Tidak. Pada tahap prototype, sensor mencatat suhu lingkungan wadah pengiriman (berlabel SIMULATED untuk demo) sebagai transparansi penanganan — bukan sertifikasi keamanan konsumsi makanan.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicNavbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="pattern-emerald relative overflow-hidden bg-emerald-950 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold" className="border-gold-400/50 bg-gold-500/20 text-gold-100">
                  <Sparkles className="h-3 w-3" />
                  Subtema 1 · Inklusivitas & Pemberdayaan Sosial
                </Badge>
                <span className="text-xs font-medium text-emerald-100/75">
                  Pasar Uji Awal: Bekasi
                </span>
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.35rem]">
                Pesanan Makanan Massal, Lebih Mudah dan Berdampak.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
                Hubungkan kebutuhan pengadaan makanan dengan UMKM lokal melalui penawaran
                transparan dan pemenuhan pesanan yang lebih inklusif.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/buyer/requests/new"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 text-sm font-bold text-emerald-950 shadow-sm transition-colors hover:bg-gold-400"
                >
                  Buat Permintaan Pesanan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register?role=SELLER"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  <Store className="h-4 w-4" />
                  Daftar sebagai UMKM
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-emerald-100/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" />
                  Bukan katalog biasa — berbasis RFQ
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" />
                  Mendukung pemenuhan kolektif UMKM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" />
                  Ramadan & sepanjang tahun
                </span>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-surface p-5 text-foreground shadow-2xl sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
                      Contoh Pemenuhan Kolektif
                    </p>
                    <h2 className="text-base font-bold text-foreground">
                      500 Paket Nasi Ayam Bakar
                    </h2>
                  </div>
                  <DemoBadge label="CONTOH DEMO" />
                </div>

                <div className="mb-4 rounded-xl border border-border bg-background p-3 text-xs text-foreground-muted">
                  “Tidak ada satu UMKM yang sanggup memenuhi 500 paket sendirian. Sistem
                  merekomendasikan pembagian adil sesuai kapasitas terverifikasi.”
                </div>

                <div className="space-y-2.5">
                  {[
                    { name: "Dapur Bu Sari (DEMO)", qty: 180, pct: 36, cap: 250, type: "Mikro" },
                    { name: "Warung Barokah Jaya (DEMO)", qty: 160, pct: 32, cap: 200, type: "Mikro" },
                    { name: "Katering Amanah Keluarga (DEMO)", qty: 160, pct: 32, cap: 180, type: "Rumahan" },
                  ].map((s) => (
                    <div key={s.name} className="rounded-xl border border-border bg-surface p-3">
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">{s.name}</span>
                        <span className="font-mono font-bold text-emerald-900 tabular-nums">
                          {s.qty} pkt
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                        <div
                          className="h-full rounded-full bg-emerald-800"
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                      <div className="mt-1 flex justify-between text-[10px] text-foreground-muted">
                        <span>Skala {s.type}</span>
                        <span>Kapasitas: {s.cap} pkt</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                  <span className="text-foreground-muted">Total alokasi (3 UMKM lokal)</span>
                  <span className="font-mono font-bold text-emerald-900">500 / 500 paket ✓</span>
                </div>

                <Link
                  href="/buyer/quotes/rfq-demo-001"
                  className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  Coba Simulasi Perbandingan Interaktif
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. One Request, Many Offers */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="emerald">Model Request-Based Procurement</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Satu Permintaan, Banyak Penawaran yang Dapat Dibandingkan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted sm:text-base">
              Berhenti menghubungi puluhan katering satu per satu. Di SAJIBERSAMA, buyer
              menentukan kebutuhan terlebih dahulu — lalu UMKM yang relevan datang membawa
              penawaran yang terukur.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ClipboardList,
                title: "Buyer-Initiated RFQ",
                desc: "Sampaikan menu, jumlah, batas harga, lokasi Bekasi, dan catatan diet/kemasan dalam satu dokumen permintaan yang rapi.",
              },
              {
                icon: Handshake,
                title: "Pemenuhan Kolektif UMKM",
                desc: "Pesan 500+ paket tanpa harus bergantung pada katering besar. Beban produksi dibagi ke beberapa UMKM terverifikasi.",
              },
              {
                icon: ShieldCheck,
                title: "Amanah & Transparan",
                desc: "Harga makanan, biaya kirim, dan biaya layanan platform ditampilkan terpisah sebelum konfirmasi. Bukti serah terima tercatat rapi.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* 3. How it works for Buyer */}
        <section className="border-y border-border bg-surface py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Badge variant="gold">Alur Buyer</Badge>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Cara Kerja untuk Donatur, Masjid & Institusi
                </h2>
              </div>
              <Link
                href="/how-it-works"
                className="text-sm font-semibold text-emerald-900 hover:underline"
              >
                Pelajari alur lengkap →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_BUYER.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-background p-5"
                >
                  <span className="font-mono text-2xl font-extrabold text-gold-600">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How it works for UMKM */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <Badge variant="emerald">Pemberdayaan UMKM</Badge>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Dapur Rumahan Kini Bisa Ikut Pesanan Skala Besar
              </h2>
              <p className="text-sm leading-relaxed text-foreground-muted sm:text-base">
                Kami percaya usaha mikro tidak harus menjadi pabrik besar untuk bertumbuh.
                Melalui kolaborasi alokasi dan aturan verifikasi yang jujur, UMKM lokal Bekasi
                mendapat akses ke permintaan masjid, komunitas, kampus, dan kantor.
              </p>
              <div className="pt-2">
                <Link
                  href="/seller/dashboard"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Lihat Dashboard UMKM (Demo)
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              {HOW_SELLER.map((item) => (
                <Card key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-foreground-muted">{item.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. AI Matching & Collective Fulfillment + 6. Order Tracking */}
        <section className="pattern-ivory border-y border-border bg-surface-muted/60 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="space-y-4 border-emerald-200 bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900">
                    <Scale className="h-5 w-5" />
                  </div>
                  <Badge variant="emerald">Decision Support</Badge>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  AI Matching & Mode Pemerataan Inklusif
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  AI membantu merapikan kebutuhan berbahasa sehari-hari menjadi draft RFQ
                  terstruktur. Rekomendasi seller selalu menyertakan alasan yang bisa dibaca,
                  sementara perhitungan kuantitas, kapasitas, dan harga dijalankan oleh kode
                  deterministik — bukan tebakan model AI.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="rounded-xl bg-background p-3 border border-border">
                    <p className="font-bold text-emerald-900">Harga Optimal</p>
                    <p className="mt-1 text-foreground-muted">
                      Prioritaskan efisiensi biaya total dalam batas kelayakan.
                    </p>
                  </div>
                  <div className="rounded-xl bg-gold-50 p-3 border border-gold-400/40">
                    <p className="font-bold text-gold-700">Pemerataan Inklusif</p>
                    <p className="mt-1 text-foreground-muted">
                      Beri peluang adil bagi UMKM mikro bervolume order rendah.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="space-y-4 bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                    <Thermometer className="h-5 w-5" />
                  </div>
                  <DemoBadge label="IoT SIMULASI" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Pelacakan Order, Batch QR & Log Suhu Wadah
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  Setiap alokasi UMKM memiliki kode batch dan status produksi yang tercatat di
                  timeline audit. Modul IoT siap menampilkan log suhu lingkungan wadah pengiriman
                  (saat ini mode simulasi berlabel jelas, siap menerima perangkat ESP32
                  terautentikasi).
                </p>
                <p className="rounded-xl border border-gold-400/40 bg-gold-50 px-3 py-2 text-[11px] text-gold-700">
                  Catatan penting: Data sensor mencatat suhu lingkungan wadah pengiriman dan
                  bukan sertifikasi bahwa makanan aman dikonsumsi.
                </p>
                <Link
                  href="/admin/iot"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline"
                >
                  Lihat dashboard IoT simulasi →
                </Link>
              </Card>
            </div>
          </div>
        </section>

        {/* 7. CTA Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="pattern-emerald rounded-3xl bg-emerald-900 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Mulai Uji Alur Pengadaan Kolektif Sekarang
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-emerald-100/85 sm:text-base">
              Coba langsung peran Buyer, Seller UMKM, maupun Admin menggunakan data simulasi
              Bekasi — dari membuat RFQ 500 paket hingga konfirmasi bukti serah terima.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/buyer/dashboard"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 text-sm font-bold text-emerald-950 hover:bg-gold-400"
              >
                Buka Demo Buyer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/seller/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/20"
              >
                Buka Demo UMKM
              </Link>
              <Link
                href="/admin/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/20"
              >
                Buka Demo Admin
              </Link>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((item) => (
              <Card key={item.q} className="space-y-1.5">
                <h3 className="text-sm font-bold text-foreground sm:text-base">{item.q}</h3>
                <p className="text-sm leading-relaxed text-foreground-muted">{item.a}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
