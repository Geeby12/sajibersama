"use client";

import Link from "next/link";
import { ArrowRight, FilePlus2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function BuyerRequestsPage() {
  const { rfqs, quotations } = useDemoStore();

  return (
    <AppShell role="BUYER">
      <PageHeader
        title="Daftar Permintaan (RFQ)"
        description="Seluruh permintaan pengadaan makanan massal yang telah Anda terbitkan."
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

      <div className="space-y-3">
        {rfqs.map((rfq) => {
          const qCount = quotations.filter((q) => q.rfqId === rfq.id).length;
          return (
            <Card
              key={rfq.id}
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-900">{rfq.code}</span>
                  <StatusBadge status={rfq.status} />
                </div>
                <h2 className="text-base font-bold text-foreground">{rfq.title}</h2>
                <p className="text-xs text-foreground-muted">{rfq.menuRequirements}</p>
                <p className="text-xs font-medium text-foreground">
                  {rfq.quantity} paket · Maks {formatIDR(rfq.maxBudgetPerUnit)}/paket ·{" "}
                  {rfq.district}, {rfq.city} · Kirim {formatDateID(rfq.deliveryDate)} ({rfq.deliveryTimeWindow})
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href={`/buyer/requests/${rfq.id}`}
                  className="inline-flex h-9 items-center rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-foreground hover:bg-surface-muted"
                >
                  Detail RFQ
                </Link>
                <Link
                  href={`/buyer/quotes/${rfq.id}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-900 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  Bandingkan Penawaran ({qCount})
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
