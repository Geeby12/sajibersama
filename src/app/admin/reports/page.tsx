"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { Card, DemoNotice, PageHeader, StatCard } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatIDR } from "@/lib/format";

export default function AdminReportsPage() {
  const { orders, sellers } = useDemoStore();
  const collectiveCount = orders.filter((o) => o.allocationMode === "COLLECTIVE").length;
  const totalValue = orders.reduce((s, o) => s + o.subtotal, 0);
  const totalMeals = orders.reduce((s, o) => s + o.totalQuantity, 0);

  const bySellerMap = new Map<string, number>();
  for (const order of orders) {
    for (const alloc of order.allocations) {
      bySellerMap.set(
        alloc.sellerName,
        (bySellerMap.get(alloc.sellerName) ?? 0) + alloc.allocatedQuantity
      );
    }
  }
  const chartData = sellers
    .filter((s) => s.verificationStatus === "VERIFIED")
    .map((s) => ({
      name: s.businessName.replace(" (DEMO)", "").slice(0, 18),
      paket: bySellerMap.get(s.businessName) ?? 0,
    }));

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Laporan Dampak & Distribusi UMKM"
        description="Metrik dihitung langsung dari data transaksi DEMO yang ada di aplikasi — bukan angka rekaan."
      />
      <DemoNotice text="Seluruh angka di bawah berasal dari data transaksi DEMO saat ini. Sebelum pilot nyata, angka ini berfungsi sebagai contoh format pelaporan." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Paket Tersalurkan (DEMO)" value={totalMeals} />
        <StatCard label="Nilai Transaksi ke UMKM (DEMO)" value={formatIDR(totalValue)} accent="gold" />
        <StatCard label="Pesanan Kolektif" value={collectiveCount} />
        <StatCard label="UMKM Mendapat Alokasi" value={bySellerMap.size} accent="gold" />
      </div>

      <Card className="space-y-4">
        <h2 className="text-base font-bold">Distribusi Paket per UMKM Terverifikasi (DEMO)</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5DEC9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#5B6761" }} />
              <YAxis tick={{ fontSize: 11, fill: "#5B6761" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5DEC9",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="paket" name="Total Paket" fill="#0F4C3A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </AppShell>
  );
}
