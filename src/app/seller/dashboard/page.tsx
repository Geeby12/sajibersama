"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, PackageCheck, SlidersHorizontal, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Card,
  DemoNotice,
  PageHeader,
  StatCard,
  StatusBadge,
} from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function SellerDashboardPage() {
  const { sellers, activeSellerId, rfqs, quotations, orders } = useDemoStore();
  const seller = sellers.find((s) => s.id === activeSellerId) ?? sellers[0];
  const openRfqs = rfqs.filter((r) => r.status === "OPEN" || r.status === "QUOTATIONS_RECEIVED");
  const myQuotes = quotations.filter((q) => q.sellerId === seller.id);
  const myAllocations = orders.flatMap((o) =>
    o.allocations
      .filter((a) => a.sellerId === seller.id)
      .map((a) => ({ order: o, alloc: a }))
  );
  const myRevenue = myAllocations.reduce((sum, x) => sum + x.alloc.subtotal, 0);

  return (
    <AppShell role="SELLER">
      <PageHeader
        title={`Halo, ${seller.businessName}`}
        badge={<StatusBadge status={seller.verificationStatus} />}
        description={`Area layanan ${seller.district}, ${seller.city} · Kapasitas harian ${seller.dailyCapacity} paket`}
        actions={
          <Link
            href="/seller/requests"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Cari Permintaan
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <DemoNotice />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="RFQ Terbuka"
          value={openRfqs.length}
          hint="Sesuai wilayah Bekasi"
          icon={<ClipboardList className="h-5 w-5" />}
        />
        <StatCard
          label="Penawaran Saya"
          value={myQuotes.length}
          hint="Aktif & tersimpan"
          icon={<SlidersHorizontal className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Alokasi Pesanan"
          value={myAllocations.length}
          hint="Tunggal & kolektif"
          icon={<PackageCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Nilai Order (DEMO)"
          value={formatIDR(myRevenue)}
          hint="Bruto makanan sebelum ongkir"
          icon={<Wallet className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">RFQ yang Cocok untuk Anda</h2>
            <Link href="/seller/requests" className="text-xs font-semibold text-emerald-900 hover:underline">
              Lihat semua →
            </Link>
          </div>
          {openRfqs.map((rfq) => (
            <div key={rfq.id} className="rounded-xl border border-border bg-background p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-emerald-900">{rfq.code}</span>
                <Badge variant="neutral">{rfq.district}</Badge>
              </div>
              <p className="text-sm font-bold">{rfq.title}</p>
              <p className="text-xs text-foreground-muted">
                {rfq.quantity} paket · maks {formatIDR(rfq.maxBudgetPerUnit)}/pkt · Kirim {formatDateID(rfq.deliveryDate)}
              </p>
              <Link
                href="/seller/requests"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline"
              >
                Kirim Penawaran →
              </Link>
            </div>
          ))}
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Alokasi Order Aktif</h2>
            <Link href="/seller/orders" className="text-xs font-semibold text-emerald-900 hover:underline">
              Kelola →
            </Link>
          </div>
          {myAllocations.map(({ order, alloc }) => (
            <Link
              key={alloc.id}
              href={`/seller/orders/${order.id}`}
              className="block rounded-xl border border-border bg-background p-3.5 hover:border-emerald-700/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-emerald-900">{alloc.batchCode}</span>
                <StatusBadge status={alloc.fulfillmentStatus} />
              </div>
              <p className="mt-1 text-sm font-bold">{order.rfqTitle}</p>
              <p className="mt-1 text-xs text-foreground-muted">
                Alokasi Anda: <strong className="text-foreground">{alloc.allocatedQuantity} paket</strong> ·{" "}
                <span className="font-mono">{formatIDR(alloc.subtotal)}</span>
              </p>
            </Link>
          ))}
        </Card>
      </div>
    </AppShell>
  );
}
