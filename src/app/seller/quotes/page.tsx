"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatIDR } from "@/lib/format";

export default function SellerQuotesPage() {
  const { quotations, rfqs, activeSellerId } = useDemoStore();
  const mine = quotations.filter((q) => q.sellerId === activeSellerId);

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Penawaran Saya"
        description="Daftar quotation yang telah diajukan beserta status keputusan buyer."
      />
      <DemoNotice />
      <div className="space-y-3">
        {mine.map((q) => {
          const rfq = rfqs.find((r) => r.id === q.rfqId);
          return (
            <Card key={q.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-900">
                    {rfq?.code ?? q.rfqId}
                  </span>
                  <h2 className="text-sm font-bold">{q.offeredMenu}</h2>
                </div>
                <StatusBadge status={q.status} />
              </div>
              <p className="text-xs text-foreground-muted">{q.specifications}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
                <span>Harga: <strong className="font-mono">{formatIDR(q.unitPrice)}/pkt</strong></span>
                <span>Kapasitas: <strong className="font-mono">{q.offeredQuantity} pkt</strong></span>
                <span>Ongkir: <strong className="font-mono">{formatIDR(q.deliveryFee)}</strong></span>
                <span>Estimasi: <strong>{q.estimatedDelivery}</strong></span>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
