"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, MessageSquareWarning, PackageCheck, Thermometer, Users } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatCard, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatIDR } from "@/lib/format";

export default function AdminDashboardPage() {
  const { sellers, rfqs, orders, complaints, settings } = useDemoStore();
  const pendingSellers = sellers.filter((s) => s.verificationStatus === "PENDING");
  const verifiedSellers = sellers.filter((s) => s.verificationStatus === "VERIFIED");
  const gmvDemo = orders.reduce((s, o) => s + o.subtotal, 0);
  const openComplaints = complaints.filter((c) => c.status !== "RESOLVED").length;

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Dashboard Admin & Operasional"
        description="Pengawasan verifikasi UMKM, transaksi RFQ/order, biaya layanan transparan, dan monitoring IoT simulasi."
      />

      <DemoNotice />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="UMKM Terverifikasi"
          value={verifiedSellers.length}
          hint={`${pendingSellers.length} menunggu verifikasi`}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          label="Total RFQ"
          value={rfqs.length}
          hint="Ramadan & sepanjang tahun"
          icon={<BarChart3 className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Nilai Pesanan UMKM (DEMO)"
          value={formatIDR(gmvDemo)}
          hint={`Biaya layanan aktif: ${settings.platformFeePercent}%`}
          icon={<PackageCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Komplain Aktif"
          value={openComplaints}
          hint="Perlu peninjauan ops"
          icon={<MessageSquareWarning className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Antrean Verifikasi UMKM</h2>
            <Link href="/admin/sellers" className="text-xs font-semibold text-emerald-900 hover:underline">
              Kelola →
            </Link>
          </div>
          {pendingSellers.length === 0 ? (
            <p className="text-xs text-foreground-muted">Semua pengajuan UMKM sudah ditinjau.</p>
          ) : (
            pendingSellers.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                <div>
                  <p className="text-sm font-bold">{s.businessName}</p>
                  <p className="text-xs text-foreground-muted">{s.district}, {s.city} · Kapasitas {s.dailyCapacity} pkt/hari</p>
                </div>
                <StatusBadge status={s.verificationStatus} />
              </div>
            ))
          )}
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Akses Cepat Operasional</h2>
            <Thermometer className="h-4 w-4 text-gold-600" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { href: "/admin/sellers", label: "Verifikasi UMKM" },
              { href: "/admin/iot", label: "IoT Monitoring (DEMO)" },
              { href: "/admin/settings/fees", label: "Pengaturan Biaya" },
              { href: "/admin/reports", label: "Laporan Dampak" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-semibold text-foreground hover:border-emerald-700/40"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-emerald-900" />
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
