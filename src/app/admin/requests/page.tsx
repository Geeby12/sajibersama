"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function AdminRequestsPage() {
  const { rfqs, quotations } = useDemoStore();

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Pantau RFQ"
        description="Daftar seluruh permintaan pengadaan massal yang masuk ke platform."
      />
      <DemoNotice />
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-border text-foreground-muted">
            <tr>
              <th className="pb-2 font-semibold">Kode</th>
              <th className="pb-2 font-semibold">Judul / Buyer</th>
              <th className="pb-2 font-semibold">Kuantitas</th>
              <th className="pb-2 font-semibold">Maks Harga</th>
              <th className="pb-2 font-semibold">Penawaran</th>
              <th className="pb-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rfqs.map((r) => (
              <tr key={r.id}>
                <td className="py-3 font-mono font-bold text-emerald-900">
                  <Link href={`/buyer/quotes/${r.id}`} className="hover:underline">
                    {r.code}
                  </Link>
                </td>
                <td className="py-3">
                  <p className="font-semibold text-foreground">{r.title}</p>
                  <p className="text-[11px] text-foreground-muted">{r.buyerName} · {formatDateID(r.deliveryDate)}</p>
                </td>
                <td className="py-3 font-mono">{r.quantity} pkt</td>
                <td className="py-3 font-mono">{formatIDR(r.maxBudgetPerUnit)}</td>
                <td className="py-3 font-mono">
                  {quotations.filter((q) => q.rfqId === r.id).length}
                </td>
                <td className="py-3">
                  <StatusBadge status={r.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
