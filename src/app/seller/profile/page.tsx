"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Badge, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function SellerProfilePage() {
  const { sellers, activeSellerId } = useDemoStore();
  const seller = sellers.find((s) => s.id === activeSellerId) ?? sellers[0];

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Profil Usaha UMKM"
        badge={<StatusBadge status={seller.verificationStatus} />}
        description="Status verifikasi dan dokumen hanya tampil sebagai terverifikasi setelah pemeriksaan admin."
      />
      <DemoNotice />
      <Card className="max-w-2xl space-y-4">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-foreground-muted">Nama Usaha</dt>
            <dd className="mt-1 font-bold">{seller.businessName}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Skala Usaha</dt>
            <dd className="mt-1 font-semibold">{seller.businessType}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Wilayah Layanan</dt>
            <dd className="mt-1 text-xs">{seller.serviceAreas.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Kisaran Harga Indikatif</dt>
            <dd className="mt-1 font-mono text-xs">{seller.indicativePriceRange}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-foreground-muted">Deskripsi</dt>
            <dd className="mt-1 text-sm text-foreground-muted">{seller.description}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-foreground-muted">Dokumen Terverifikasi (DEMO)</dt>
            <dd className="mt-1.5 flex flex-wrap gap-2">
              {seller.verifiedDocuments.map((d) => (
                <Badge key={d} variant="emerald">{d}</Badge>
              ))}
            </dd>
          </div>
        </dl>
      </Card>
    </AppShell>
  );
}
