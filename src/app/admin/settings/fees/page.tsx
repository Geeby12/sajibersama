"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function AdminFeeSettingsPage() {
  const { settings, updatePlatformSettings } = useDemoStore();
  const [fee, setFee] = useState(settings.platformFeePercent);
  const [minC, setMinC] = useState(settings.iotWarningMinC);
  const [maxC, setMaxC] = useState(settings.iotWarningMaxC);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updatePlatformSettings({
      platformFeePercent: Math.min(25, Math.max(0, fee)),
      iotWarningMinC: minC,
      iotWarningMaxC: maxC,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="Pengaturan Biaya Layanan & Parameter"
        description="Perubahan persentase biaya layanan langsung tercermin pada kalkulasi rincian biaya di halaman perbandingan penawaran."
      />
      <DemoNotice text="Biaya layanan platform terpisah dari pajak. Pajak bukan keuntungan platform." />
      <Card className="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="fee-pct" className="mb-1 block text-xs font-semibold">
              Biaya Layanan Platform (%) — Bukan Pajak
            </label>
            <input
              id="fee-pct"
              type="number"
              min={0}
              max={25}
              step={0.5}
              value={fee}
              onChange={(e) => setFee(Number(e.target.value))}
              className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="iot-min" className="mb-1 block text-xs font-semibold">
                Ambang Bawah Suhu IoT (°C)
              </label>
              <input
                id="iot-min"
                type="number"
                value={minC}
                onChange={(e) => setMinC(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm"
              />
            </div>
            <div>
              <label htmlFor="iot-max" className="mb-1 block text-xs font-semibold">
                Ambang Atas Suhu IoT (°C)
              </label>
              <input
                id="iot-max"
                type="number"
                value={maxC}
                onChange={(e) => setMaxC(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm"
              />
            </div>
          </div>

          <Button type="submit">
            <CheckCircle2 className="h-4 w-4" />
            Simpan Pengaturan
          </Button>
          {saved ? (
            <p className="text-xs font-semibold text-emerald-800">
              Pengaturan tersimpan (DEMO): biaya layanan {fee}%.
            </p>
          ) : null}
        </form>
      </Card>
    </AppShell>
  );
}
