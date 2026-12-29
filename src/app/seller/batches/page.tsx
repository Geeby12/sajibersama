"use client";

import { QRCodeSVG } from "qrcode.react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function SellerBatchesPage() {
  const { orders, activeSellerId } = useDemoStore();
  const batches = orders.flatMap((o) =>
    o.allocations
      .filter((a) => a.sellerId === activeSellerId)
      .map((a) => ({ order: o, alloc: a }))
  );

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Catatan Batch & Kode QR"
        description="Identitas batch produksi untuk melacak konsistensi pengemasan dan keterkaitan wadah."
      />
      <DemoNotice />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map(({ order, alloc }) => (
          <Card key={alloc.id} className="flex flex-col items-center space-y-3 text-center">
            <StatusBadge status={alloc.fulfillmentStatus} />
            <div className="rounded-xl border border-border bg-white p-2.5">
              <QRCodeSVG value={`SAJIBERSAMA:${order.code}:${alloc.batchCode}`} size={112} level="M" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-emerald-900">{alloc.batchCode}</p>
              <p className="text-xs font-medium text-foreground">{order.rfqTitle}</p>
              <p className="text-xs text-foreground-muted">{alloc.allocatedQuantity} paket</p>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
