"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

function BuyerRequestDetailContent() {
  const params = useParams<{ id: string }>();
  const { rfqs, quotations } = useDemoStore();
  const rfq = rfqs.find((r) => r.id === params.id);

  if (!rfq) {
    return (
      <AppShell role="BUYER">
        <Card className="space-y-3 text-center py-10">
          <p className="text-base font-bold">RFQ tidak ditemukan</p>
          <Link href="/buyer/requests" className="text-sm font-semibold text-emerald-900 hover:underline">
            ← Kembali ke daftar RFQ
          </Link>
        </Card>
      </AppShell>
    );
  }

  const relatedQuotes = quotations.filter((q) => q.rfqId === rfq.id);

  return (
    <AppShell role="BUYER">
      <Link href="/buyer/requests" className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-muted hover:text-emerald-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Permintaan
      </Link>

      <PageHeader
        title={rfq.title}
        badge={<StatusBadge status={rfq.status} />}
        description={`Kode ${rfq.code} · Dibuat oleh ${rfq.buyerName}`}
        actions={
          <Link
            href={`/buyer/quotes/${rfq.id}`}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Bandingkan {relatedQuotes.length} Penawaran
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <DemoNotice />

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-sm font-bold">Spesifikasi Menu & Kemasan</h2>
          <p className="text-sm text-foreground">{rfq.menuRequirements}</p>
          <dl className="grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
            <div>
              <dt className="text-foreground-muted">Kemasan</dt>
              <dd className="mt-0.5 font-medium">{rfq.packagingRequirements}</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Alergi / Diet</dt>
              <dd className="mt-0.5 font-medium">{rfq.dietaryNotes}</dd>
            </div>
          </dl>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-sm font-bold">Kuantitas, Anggaran & Pengiriman</h2>
          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-foreground-muted">Jumlah Paket</dt>
              <dd className="mt-0.5 font-mono text-sm font-bold">{rfq.quantity} paket</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Maks Anggaran / Paket</dt>
              <dd className="mt-0.5 font-mono text-sm font-bold">{formatIDR(rfq.maxBudgetPerUnit)}</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Jadwal Kirim</dt>
              <dd className="mt-0.5 font-medium">{formatDateID(rfq.deliveryDate)} ({rfq.deliveryTimeWindow})</dd>
            </div>
            <div>
              <dt className="text-foreground-muted">Lokasi</dt>
              <dd className="mt-0.5 font-medium">{rfq.district}, {rfq.city}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-foreground-muted">Alamat Lengkap</dt>
              <dd className="mt-0.5 font-medium">{rfq.destinationAddress}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </AppShell>
  );
}

export default function BuyerRequestDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-foreground-muted">Memuat detail RFQ...</div>}>
      <BuyerRequestDetailContent />
    </Suspense>
  );
}
