"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";
import type { FulfillmentStatus } from "@/types/domain";

const FLOW: { status: FulfillmentStatus; label: string }[] = [
  { status: "CONFIRMED", label: "Dikonfirmasi" },
  { status: "PRODUCTION", label: "Produksi" },
  { status: "READY_TO_SHIP", label: "Siap Dikirim" },
  { status: "DISPATCHED", label: "Dikirim" },
  { status: "DELIVERED", label: "Tiba di Lokasi" },
];

function SellerOrderDetailContent() {
  const params = useParams<{ id: string }>();
  const { orders, activeSellerId, updateAllocationStatus } = useDemoStore();
  const order = orders.find((o) => o.id === params.id);
  const alloc = order?.allocations.find((a) => a.sellerId === activeSellerId);

  if (!order || !alloc) {
    return (
      <AppShell role="SELLER">
        <Card className="py-10 text-center space-y-2">
          <p className="font-bold">Alokasi pesanan tidak ditemukan</p>
          <Link href="/seller/orders" className="text-sm font-semibold text-emerald-900 hover:underline">
            ← Kembali ke Pesanan Masuk
          </Link>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell role="SELLER">
      <Link href="/seller/orders" className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-muted hover:text-emerald-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Pesanan Masuk
      </Link>

      <PageHeader
        title={`Produksi Batch ${alloc.batchCode}`}
        badge={<StatusBadge status={alloc.fulfillmentStatus} />}
        description={`${order.rfqTitle} · Tujuan: ${order.destinationAddress}`}
      />

      <DemoNotice />

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="space-y-4 md:col-span-2">
          <h2 className="text-base font-bold">Standar & Target Porsi Anda</h2>
          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-border bg-background p-3">
              <dt className="text-foreground-muted">Alokasi Anda</dt>
              <dd className="mt-1 font-mono text-base font-bold text-emerald-900">
                {alloc.allocatedQuantity} paket
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-background p-3">
              <dt className="text-foreground-muted">Subtotal Dapur</dt>
              <dd className="mt-1 font-mono text-base font-bold">{formatIDR(alloc.subtotal)}</dd>
            </div>
            <div className="rounded-lg border border-border bg-background p-3 col-span-2">
              <dt className="text-foreground-muted">Standar Kemasan Kolektif</dt>
              <dd className="mt-1 font-medium">{order.packagingStandard}</dd>
            </div>
            <div className="rounded-lg border border-border bg-background p-3 col-span-2">
              <dt className="text-foreground-muted">Jadwal Serah Terima</dt>
              <dd className="mt-1 font-medium">{formatDateID(order.deliveryDate)} ({order.deliveryTimeWindow})</dd>
            </div>
          </dl>

          <div className="space-y-2 border-t border-border pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground-muted">
              Perbarui Status Pemenuhan
            </h3>
            <div className="flex flex-wrap gap-2">
              {FLOW.map((step) => (
                <Button
                  key={step.status}
                  size="sm"
                  variant={alloc.fulfillmentStatus === step.status ? "primary" : "outline"}
                  onClick={() =>
                    updateAllocationStatus(
                      order.id,
                      alloc.id,
                      step.status,
                      `${alloc.sellerName} memperbarui batch ${alloc.batchCode} ke status: ${step.label}.`
                    )
                  }
                >
                  {step.label}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center space-y-3 text-center">
          <p className="text-xs font-bold text-foreground">Label QR Batch Produksi</p>
          <div className="rounded-xl border border-border bg-white p-3">
            <QRCodeSVG value={`SAJIBERSAMA:${order.code}:${alloc.batchCode}`} size={136} level="M" />
          </div>
          <p className="font-mono text-xs font-bold text-emerald-900">{alloc.batchCode}</p>
          <p className="text-[11px] text-foreground-muted">
            Tempelkan pada wadah distribusi untuk memudahkan pencocokan order kolektif dan perangkat IoT.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

export default function SellerOrderDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-foreground-muted">Memuat detail batch...</div>}>
      <SellerOrderDetailContent />
    </Suspense>
  );
}
