"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function HelpPage() {
  const { activeRole } = useDemoStore();

  return (
    <AppShell role={activeRole}>
      <PageHeader
        title="Panduan Demo SAJIBERSAMA"
        description="Langkah cepat menguji alur penuh dari RFQ 500 paket hingga bukti serah terima."
      />
      <DemoNotice />
      <Card className="max-w-3xl space-y-3 text-sm leading-relaxed">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Buka menu <strong>Buyer → Buat Permintaan</strong> untuk mencoba asisten draft teks Bahasa Indonesia (<code>MockAIProvider</code>) dan konfirmasi manual.</li>
          <li>Buka <strong>Buyer → Permintaan → Bandingkan Penawaran</strong> pada <code>RFQ-2027-001</code> (500 paket nasi ayam bakar).</li>
          <li>Coba toggle <strong>Harga Optimal</strong> vs <strong>Pemerataan Inklusif</strong> untuk melihat bagaimana alokasi kolektif berubah tanpa melanggar kapasitas & anggaran.</li>
          <li>Klik <strong>Setujui Alokasi & Buat Order</strong> untuk membuat order lengkap dengan <em>Batch Spec Sheet</em>, kode QR, dan rincian biaya layanan transparan (bukan pajak).</li>
          <li>Pindah peran ke <strong>Seller</strong> melalui <em>Switch Peran Demo</em> di sidebar untuk mengirim penawaran baru atau memperbarui status produksi batch.</li>
          <li>Pindah peran ke <strong>Admin</strong> untuk memverifikasi UMKM (<code>Snack &amp; Kue Al-Falah</code>), mengubah persentase biaya layanan, dan menambah titik simulasi suhu IoT.</li>
        </ol>
      </Card>
    </AppShell>
  );
}
