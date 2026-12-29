"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateTimeID } from "@/lib/format";

export default function AdminComplaintsPage() {
  const { complaints, updateComplaintStatus } = useDemoStore();

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Penanganan Komplain & Insiden"
        description="Catat dan selesaikan laporan kualitas, keterlambatan, atau pengemasan."
      />
      <DemoNotice />
      <div className="space-y-3">
        {complaints.map((c) => (
          <Card key={c.id} className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-bold text-emerald-900">{c.orderCode}</p>
                <h2 className="text-sm font-bold">{c.category}</h2>
                <p className="text-[11px] text-foreground-muted">
                  {c.reporterName} · {formatDateTimeID(c.createdAt)}
                </p>
              </div>
              <StatusBadge status={c.status === "OPEN" ? "OPEN_COMPLAINT" : c.status} />
            </div>
            <p className="text-xs text-foreground">{c.description}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => updateComplaintStatus(c.id, "IN_REVIEW")}>
                Tandai Ditinjau
              </Button>
              <Button size="sm" onClick={() => updateComplaintStatus(c.id, "RESOLVED")}>
                Selesaikan
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
