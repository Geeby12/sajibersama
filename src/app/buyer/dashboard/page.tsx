"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, FilePlus2, PackageCheck, Users } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Card,
  DemoNotice,
  PageHeader,
  StatCard,
  StatusBadge,
} from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function BuyerDashboardPage() {
  const { rfqs, quotations, orders } = useDemoStore();
  const activeRfqs = rfqs.filter((r) => r.status !== "CANCELLED" && r.status !== "EXPIRED");
  const totalMealsOrdered = orders.reduce((sum, o) => sum + o.totalQuantity, 0);
  const uniqueSellersEmpowered = new Set(
    orders.flatMap((o) => o.allocations.map((a) => a.sellerId))
  ).size;

  return (
    <AppShell role="BUYER">
      <PageHeader
        title="Dashboard Buyer"
        description="Kelola permintaan pengadaan makanan massal, bandingkan penawaran UMKM, dan pantau bukti serah terima."
        actions={
          <Link
            href="/buyer/requests/new"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <FilePlus2 className="h-4 w-4" />
            Buat Permintaan Pesanan
          </Link>
        }
      />

      <DemoNotice />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="RFQ Aktif (DEMO)"
          value={activeRfqs.length}
          hint="Menunggu / menerima penawaran"
          icon={<ClipboardList className="h-5 w-5" />}
        />
        <StatCard
          label="Total Penawaran Masuk"
          value={quotations.length}
          hint="Dari UMKM lokal Bekasi"
          icon={<Users className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Order Berjalan / Selesai"
          value={orders.length}
          hint={`${totalMealsOrdered} paket tercatat (DEMO)`}
          icon={<PackageCheck className="h-5 w-5" />}
        />
        <StatCard
          label="UMKM Terlibat"
          value={uniqueSellersEmpowered}
          hint="Berdasarkan order demo"
          icon={<Users className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground">Permintaan Terbaru (RFQ)</h2>
            <Link
              href="/buyer/requests"
              className="text-xs font-semibold text-emerald-900 hover:underline"
            >
              Lihat semua →
            </Link>
          </div>

          <div className="space-y-3">
            {rfqs.map((rfq) => {
              const qCount = quotations.filter((q) => q.rfqId === rfq.id).length;
              return (
                <div
                  key={rfq.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-emerald-900">
                        {rfq.code}
                      </span>
                      <StatusBadge status={rfq.status} />
                    </div>
                    <p className="truncate text-sm font-bold text-foreground">{rfq.title}</p>
                    <p className="text-xs text-foreground-muted">
                      {rfq.quantity} paket · maks {formatIDR(rfq.maxBudgetPerUnit)}/pkt ·{" "}
                      {rfq.district}, {rfq.city} · Kirim {formatDateID(rfq.deliveryDate)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/buyer/quotes/${rfq.id}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-900 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      Bandingkan ({qCount})
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground">Pesanan Terkini</h2>
            <Link
              href="/buyer/orders"
              className="text-xs font-semibold text-emerald-900 hover:underline"
            >
              Semua →
            </Link>
          </div>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <Link
                key={order.id}
                href={`/buyer/orders/${order.id}`}
                className="block rounded-xl border border-border bg-background p-3.5 transition-colors hover:border-emerald-700/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-900">
                    {order.code}
                  </span>
                  <StatusBadge status={order.orderStatus} />
                </div>
                <p className="mt-1 text-sm font-semibold text-foreground">{order.rfqTitle}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-foreground-muted">
                  <span>{order.allocations.length} UMKM · {order.totalQuantity} pkt</span>
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    {formatIDR(order.grandTotal)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
