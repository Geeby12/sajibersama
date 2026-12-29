"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatCard, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatIDR } from "@/lib/format";

export default function SellerEarningsPage() {
  const { orders, activeSellerId } = useDemoStore();
  const mine = orders.flatMap((o) =>
    o.allocations
      .filter((a) => a.sellerId === activeSellerId)
      .map((a) => ({ order: o, alloc: a }))
  );
  const foodTotal = mine.reduce((s, x) => s + x.alloc.subtotal, 0);
  const deliveryTotal = mine.reduce((s, x) => s + x.alloc.deliveryFee, 0);

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Ringkasan Pendapatan UMKM"
        description="Catatan transaksi dan status pembayaran simulasi. Bukan settlement bank nyata."
      />
      <DemoNotice />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Subtotal Makanan" value={formatIDR(foodTotal)} hint="Data order demo" />
        <StatCard label="Biaya Pengiriman" value={formatIDR(deliveryTotal)} accent="gold" />
        <StatCard label="Total Penerimaan Bruto" value={formatIDR(foodTotal + deliveryTotal)} />
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead className="border-b border-border text-foreground-muted">
            <tr>
              <th className="pb-2 font-semibold">Order / Batch</th>
              <th className="pb-2 font-semibold">Kuantitas</th>
              <th className="pb-2 font-semibold">Subtotal</th>
              <th className="pb-2 font-semibold">Ongkir</th>
              <th className="pb-2 font-semibold">Status Pembayaran</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mine.map(({ order, alloc }) => (
              <tr key={alloc.id}>
                <td className="py-3 font-mono font-semibold text-emerald-900">
                  {order.code} / {alloc.batchCode}
                </td>
                <td className="py-3 font-mono">{alloc.allocatedQuantity} pkt</td>
                <td className="py-3 font-mono">{formatIDR(alloc.subtotal)}</td>
                <td className="py-3 font-mono">{formatIDR(alloc.deliveryFee)}</td>
                <td className="py-3">
                  <StatusBadge status={order.paymentStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
