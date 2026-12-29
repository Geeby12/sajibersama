"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatIDR } from "@/lib/format";

export default function AdminOrdersPage() {
  const { orders } = useDemoStore();

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Pantau Order"
        description="Seluruh transaksi tunggal dan kolektif beserta rincian biaya layanan."
      />
      <DemoNotice />
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="border-b border-border text-foreground-muted">
            <tr>
              <th className="pb-2 font-semibold">Kode Order</th>
              <th className="pb-2 font-semibold">Buyer & Mode</th>
              <th className="pb-2 font-semibold">Total Paket</th>
              <th className="pb-2 font-semibold">Subtotal UMKM</th>
              <th className="pb-2 font-semibold">Biaya Layanan</th>
              <th className="pb-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="py-3 font-mono font-bold text-emerald-900">
                  <Link href={`/buyer/orders/${o.id}`} className="hover:underline">
                    {o.code}
                  </Link>
                </td>
                <td className="py-3">
                  <p className="font-semibold">{o.buyerName}</p>
                  <div className="mt-1">
                    <Badge variant={o.allocationMode === "COLLECTIVE" ? "gold" : "neutral"}>
                      {o.allocationMode === "COLLECTIVE" ? `Kolektif (${o.allocations.length} UMKM)` : "Tunggal"}
                    </Badge>
                  </div>
                </td>
                <td className="py-3 font-mono">{o.totalQuantity} pkt</td>
                <td className="py-3 font-mono">{formatIDR(o.subtotal)}</td>
                <td className="py-3 font-mono">{formatIDR(o.platformFee)} ({o.platformFeeRate}%)</td>
                <td className="py-3">
                  <StatusBadge status={o.orderStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
