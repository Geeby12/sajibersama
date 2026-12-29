"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { DEMO_BUYER_PROFILE } from "@/lib/data/demo-data";

export default function BuyerProfilePage() {
  return (
    <AppShell role="BUYER">
      <PageHeader
        title="Profil Buyer"
        description="Informasi akun organisasi/panitia untuk pengadaan makanan massal."
      />
      <DemoNotice text="Pengeditan profil terhubung ke database Supabase pada Milestone 2." />
      <Card className="max-w-2xl space-y-4">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-foreground-muted">Nama Penanggung Jawab</dt>
            <dd className="mt-1 font-semibold">{DEMO_BUYER_PROFILE.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Organisasi / Masjid</dt>
            <dd className="mt-1 font-semibold">{DEMO_BUYER_PROFILE.organizationName}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Jenis Buyer</dt>
            <dd className="mt-1 font-medium">{DEMO_BUYER_PROFILE.buyerType}</dd>
          </div>
          <div>
            <dt className="text-xs text-foreground-muted">Wilayah</dt>
            <dd className="mt-1 font-medium">{DEMO_BUYER_PROFILE.district}, {DEMO_BUYER_PROFILE.city}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-foreground-muted">Alamat Pengiriman Utama</dt>
            <dd className="mt-1 font-medium">{DEMO_BUYER_PROFILE.address}</dd>
          </div>
        </dl>
      </Card>
    </AppShell>
  );
}
