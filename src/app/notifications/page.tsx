"use client";

import Link from "next/link";
import { CheckCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateTimeID } from "@/lib/format";

export default function NotificationsPage() {
  const { activeRole, notifications, markNotificationRead } = useDemoStore();

  return (
    <AppShell role={activeRole}>
      <PageHeader
        title="Notifikasi"
        description="Aktivitas terbaru terkait RFQ, penawaran masuk, verifikasi, dan status pesanan."
      />
      <DemoNotice />
      <div className="space-y-3">
        {notifications.map((n) => (
          <Card
            key={n.id}
            className={`flex flex-col justify-between gap-3 sm:flex-row sm:items-center ${
              n.read ? "opacity-75" : "border-emerald-200 bg-emerald-50/40"
            }`}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={n.roleTarget === "BUYER" ? "emerald" : n.roleTarget === "SELLER" ? "gold" : "info"}>
                  {n.roleTarget}
                </Badge>
                <span className="text-[11px] text-foreground-muted">{formatDateTimeID(n.createdAt)}</span>
              </div>
              <h2 className="text-sm font-bold">{n.title}</h2>
              <p className="text-xs text-foreground-muted">{n.body}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link
                href={n.linkUrl}
                onClick={() => markNotificationRead(n.id)}
                className="inline-flex h-8 items-center rounded-lg bg-emerald-900 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                Buka
              </Link>
              {!n.read ? (
                <Button size="sm" variant="outline" onClick={() => markNotificationRead(n.id)}>
                  <CheckCheck className="h-3.5 w-3.5" />
                  Tandai Dibaca
                </Button>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
