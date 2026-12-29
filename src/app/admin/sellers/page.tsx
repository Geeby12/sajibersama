"use client";

import { CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function AdminSellersPage() {
  const { sellers, updateSellerVerification } = useDemoStore();

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Verifikasi UMKM Seller"
        description="Badge verifikasi hanya diberikan setelah pemeriksaan admin. Jangan tampilkan sertifikasi yang belum diperiksa."
      />
      <DemoNotice />
      <div className="space-y-3">
        {sellers.map((s) => (
          <Card key={s.id} className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold">{s.businessName}</h2>
                <StatusBadge status={s.verificationStatus} />
                <Badge variant="neutral">Skala {s.businessType}</Badge>
              </div>
              <p className="text-xs text-foreground-muted">
                {s.district}, {s.city} · Kapasitas {s.dailyCapacity} pkt/hari · {s.description}
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {s.verifiedDocuments.length > 0 ? (
                  s.verifiedDocuments.map((d) => (
                    <Badge key={d} variant="emerald">{d}</Badge>
                  ))
                ) : (
                  <span className="text-foreground-muted">Belum ada dokumen terverifikasi.</span>
                )}
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button
                size="sm"
                variant={s.verificationStatus === "VERIFIED" ? "outline" : "primary"}
                onClick={() => updateSellerVerification(s.id, "VERIFIED")}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verifikasi
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateSellerVerification(s.id, "REJECTED")}
              >
                <XCircle className="h-3.5 w-3.5" />
                Tolak
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => updateSellerVerification(s.id, "SUSPENDED")}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Tangguhkan
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
