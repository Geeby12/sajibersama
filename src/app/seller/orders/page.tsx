"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function SellerOrdersPage() {
  const { orders, activeSellerId } = useDemoStore();
  const mine = orders.flatMap((order) =>
    order.allocations
      .filter((a) => a.sellerId === activeSellerId)
      .map((alloc) => ({ order, alloc }))
  );

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Pesanan Masuk (Alokasi UMKM)"
        description="Perbarui status produksi dan pengiriman untuk alokasi porsi dapur Anda."
      />
      <DemoNotice />
      <div className="space-y-3">
        {mine.length === 0 ? (
          <Card className="py-10 text-center text-sm text-foreground-muted">
            Belum ada alokasi order untuk UMKM ini.
          </Card>
        ) : (
          mine.map(({ order, alloc }) => (
            <Card key={alloc.id} className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-900">{order.code}</span>
                  <span className="font-mono text-xs text-foreground-muted">{alloc.batchCode}</span>
                  <StatusBadge status={alloc.fulfillmentStatus} />
                </div>
                <h2 className="text-base font-bold">{order.rfqTitle}</h2>
                <p className="text-xs text-foreground-muted">
                  Alokasi: <strong className="text-foreground">{alloc.allocatedQuantity} paket</strong> ·{" "}
                  Nilai: <strong className="font-mono text-foreground">{formatIDR(alloc.subtotal)}</strong> ·{" "}
                  Kirim {formatDateID(order.deliveryDate)}
                </p>
              </div>
              <Link
                href={`/seller/orders/${order.id}`}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                Kelola Produksi
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Card>
          ))
        )}
      </div>
    </AppShell>
  );
}
