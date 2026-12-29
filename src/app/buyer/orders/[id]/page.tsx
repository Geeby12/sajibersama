"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, ClipboardCheck, QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  Card,
  DemoNotice,
  PageHeader,
  StatusBadge,
} from "@/components/ui/primitives";
import { FeeBreakdownCard } from "@/components/orders/FeeBreakdownCard";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatDateTimeID, formatIDR } from "@/lib/format";

function BuyerOrderDetailContent() {
  const params = useParams<{ id: string }>();
  const { orders, confirmDeliveryProof } = useDemoStore();
  const order = orders.find((o) => o.id === params.id);
  const [proofNotes, setProofNotes] = useState<Record<string, string>>({});
  const [proofCodes, setProofCodes] = useState<Record<string, string>>({});

  if (!order) {
    return (
      <AppShell role="BUYER">
        <Card className="py-10 text-center space-y-3">
          <p className="font-bold">Order tidak ditemukan</p>
          <Link href="/buyer/orders" className="text-sm font-semibold text-emerald-900 hover:underline">
            ← Kembali ke Pesanan
          </Link>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell role="BUYER">
      <Link href="/buyer/orders" className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-muted hover:text-emerald-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Pesanan
      </Link>

      <PageHeader
        title={`Order ${order.code}`}
        description={`${order.rfqTitle} · ${formatDateID(order.deliveryDate)} (${order.deliveryTimeWindow})`}
        badge={
          <div className="flex flex-wrap gap-1.5">
            <StatusBadge status={order.orderStatus} />
            <StatusBadge status={order.paymentStatus} />
          </div>
        }
      />

      <DemoNotice text="Pembayaran berstatus simulasi dan kode konfirmasi penerima disamarkan. Jangan pernah memasukkan data pribadi penerima yang tidak diperlukan." />

      {/* Impact Receipt */}
      <Card className="border-emerald-200 bg-emerald-50/70">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-wider text-emerald-900 uppercase">
              Impact Mini-Receipt (DEMO)
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-950">
              {order.totalQuantity} paket terhubung ke {order.allocations.length} UMKM lokal Bekasi
              ({formatIDR(order.subtotal)} langsung untuk dapur UMKM).
            </p>
          </div>
          <Badge variant="emerald">
            Mode: {order.strategyUsed === "INCLUSIVE_FAIRNESS" ? "Pemerataan Inklusif" : "Harga Optimal"}
          </Badge>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {/* Batch Spec Sheet */}
          <Card className="space-y-2.5">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <ClipboardCheck className="h-4 w-4 text-emerald-900" />
              Lembar Spesifikasi Standar Kolektif (Batch Spec Sheet)
            </h2>
            <dl className="grid gap-2 text-xs sm:grid-cols-2">
              <div className="rounded-lg bg-background p-2.5 border border-border">
                <dt className="text-foreground-muted">Standar Kemasan</dt>
                <dd className="mt-0.5 font-medium">{order.packagingStandard}</dd>
              </div>
              <div className="rounded-lg bg-background p-2.5 border border-border">
                <dt className="text-foreground-muted">Catatan Alergi / Diet</dt>
                <dd className="mt-0.5 font-medium">{order.dietaryNotes || "-"}</dd>
              </div>
              <div className="rounded-lg bg-background p-2.5 border border-border sm:col-span-2">
                <dt className="text-foreground-muted">Tujuan & Waktu Serah Terima</dt>
                <dd className="mt-0.5 font-medium">
                  {order.destinationAddress} · {formatDateID(order.deliveryDate)} ({order.deliveryTimeWindow})
                </dd>
              </div>
            </dl>
          </Card>

          {/* Allocations & Delivery Proof */}
          <div className="space-y-3">
            <h2 className="text-base font-bold">Alokasi per UMKM & Bukti Serah Terima</h2>
            {order.allocations.map((alloc) => (
              <Card key={alloc.id} className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold">{alloc.sellerName}</h3>
                      <StatusBadge status={alloc.fulfillmentStatus} />
                    </div>
                    <p className="mt-1 text-xs text-foreground-muted">
                      Batch <span className="font-mono font-semibold text-foreground">{alloc.batchCode}</span> ·{" "}
                      {alloc.allocatedQuantity} paket × {formatIDR(alloc.unitPrice)} ={" "}
                      <span className="font-mono font-semibold text-foreground">{formatIDR(alloc.subtotal)}</span>
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-white p-1.5">
                    <QRCodeSVG
                      value={`SAJIBERSAMA:${order.code}:${alloc.batchCode}`}
                      size={52}
                      level="M"
                    />
                  </div>
                </div>

                {alloc.deliveryProof ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950 space-y-1">
                    <p className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-800" />
                      Bukti Serah Terima Terkonfirmasi (DEMO)
                    </p>
                    <p>{alloc.deliveryProof.note}</p>
                    <p className="text-[11px] text-emerald-900/75">
                      Kode penerima: <span className="font-mono">{alloc.deliveryProof.receiverCodeMasked}</span> ·{" "}
                      {formatDateTimeID(alloc.deliveryProof.deliveredAt)}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-border bg-background p-3 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold">
                      <QrCode className="h-3.5 w-3.5 text-gold-600" />
                      Konfirmasi Penerimaan Batch Ini
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        placeholder="Catatan penerimaan (mis. lengkap & rapi)"
                        value={proofNotes[alloc.id] ?? ""}
                        onChange={(e) =>
                          setProofNotes((p) => ({ ...p, [alloc.id]: e.target.value }))
                        }
                        className="h-9 rounded-lg border border-border bg-surface px-2.5 text-xs outline-none focus:border-emerald-800"
                      />
                      <input
                        placeholder="Kode konfirmasi panitia (contoh: 4821)"
                        value={proofCodes[alloc.id] ?? ""}
                        onChange={(e) =>
                          setProofCodes((p) => ({ ...p, [alloc.id]: e.target.value }))
                        }
                        className="h-9 rounded-lg border border-border bg-surface px-2.5 font-mono text-xs outline-none focus:border-emerald-800"
                      />
                    </div>
                    <Button
                      size="sm"
                      onClick={() =>
                        confirmDeliveryProof(
                          order.id,
                          alloc.id,
                          proofNotes[alloc.id]?.trim() || "Diterima lengkap oleh panitia (DEMO).",
                          proofCodes[alloc.id]?.trim() || "4821"
                        )
                      }
                    >
                      Konfirmasi Bukti Diterima
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <FeeBreakdownCard
            subtotal={order.subtotal}
            deliveryTotal={order.deliveryTotal}
            platformFeeRate={order.platformFeeRate}
            platformFee={order.platformFee}
            grandTotal={order.grandTotal}
          />

          <Card className="space-y-3">
            <h3 className="text-sm font-bold">Riwayat Aktivitas (Audit Timeline)</h3>
            <ol className="space-y-3 border-l-2 border-emerald-200 pl-4 text-xs">
              {order.events.map((ev) => (
                <li key={ev.id} className="relative space-y-0.5">
                  <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-emerald-800 ring-2 ring-surface" />
                  <p className="font-semibold text-foreground">{ev.note}</p>
                  <p className="text-[11px] text-foreground-muted">
                    {ev.actorName} ({ev.actorRole}) · {formatDateTimeID(ev.createdAt)}
                  </p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function BuyerOrderDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-foreground-muted">Memuat detail pesanan...</div>}>
      <BuyerOrderDetailContent />
    </Suspense>
  );
}
