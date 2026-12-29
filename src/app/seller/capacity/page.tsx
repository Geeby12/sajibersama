"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function SellerCapacityPage() {
  const { sellers, activeSellerId, updateSellerCapacity } = useDemoStore();
  const seller = sellers.find((s) => s.id === activeSellerId) ?? sellers[0];
  const [cap, setCap] = useState(seller.dailyCapacity);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateSellerCapacity(seller.id, cap);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Kapasitas & Jadwal Produksi"
        description="Batas kapasitas harian digunakan sistem agar penawaran dan alokasi kolektif tidak melebihi kemampuan dapur Anda."
      />
      <DemoNotice />
      <Card className="max-w-lg space-y-4">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="daily-cap" className="mb-1 block text-xs font-semibold">
              Kapasitas Produksi Harian Maksimum (paket/hari)
            </label>
            <input
              id="daily-cap"
              type="number"
              min={10}
              max={5000}
              value={cap}
              onChange={(e) => setCap(Number(e.target.value))}
              className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm"
            />
          </div>
          <Button type="submit">
            <CheckCircle2 className="h-4 w-4" />
            Simpan Kapasitas
          </Button>
          {saved ? (
            <p className="text-xs font-semibold text-emerald-800">
              Kapasitas berhasil diperbarui menjadi {cap} paket/hari (DEMO).
            </p>
          ) : null}
        </form>
      </Card>
    </AppShell>
  );
}
