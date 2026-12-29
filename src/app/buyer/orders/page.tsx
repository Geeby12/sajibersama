"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function BuyerOrdersPage() {
  const { orders } = useDemoStore();

  return (
    <AppShell role="BUYER">
      <PageHeader
        title="Pesanan Saya"
        description="Pantau status pemenuhan tunggal maupun kolektif serta bukti serah terima."
      />
      <DemoNotice />
      <div className="space-y-3">
        {orders.map((order) => (
          <Card key={order.id} className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-900">{order.code}</span>
                <StatusBadge status={order.orderStatus} />
                <Badge variant={order.allocationMode === "COLLECTIVE" ? "gold" : "neutral"}>
                  {order.allocationMode === "COLLECTIVE"
                    ? `Kolektif (${order.allocations.length} UMKM)`
                    : "Tunggal"}
                </Badge>
              </div>
              <h2 className="text-base font-bold">{order.rfqTitle}</h2>
              <p className="text-xs text-foreground-muted">
                {order.totalQuantity} paket · Kirim {formatDateID(order.deliveryDate)} ({order.deliveryTimeWindow}) ·{" "}
                Total <strong className="font-mono text-foreground">{formatIDR(order.grandTotal)}</strong>
              </p>
            </div>
            <Link
              href={`/buyer/orders/${order.id}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Lacak & Bukti Kirim
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
