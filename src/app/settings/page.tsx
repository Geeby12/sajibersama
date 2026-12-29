"use client";

import { RotateCcw } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";

export default function SettingsPage() {
  const { activeRole, resetDemoData } = useDemoStore();

  return (
    <AppShell role={activeRole}>
      <PageHeader
        title="Pengaturan"
        description="Preferensi prototype lokal dan reset skenario demo."
      />
      <DemoNotice />
      <Card className="max-w-xl space-y-4">
        <div>
          <h2 className="text-sm font-bold">Reset Data Demo</h2>
          <p className="mt-1 text-xs text-foreground-muted">
            Kembalikan seluruh RFQ, quotation, order, status verifikasi UMKM, dan pembacaan IoT
            simulasi ke kondisi awal untuk presentasi.
          </p>
        </div>
        <Button variant="outline" onClick={resetDemoData}>
          <RotateCcw className="h-4 w-4" />
          Reset Data Demo ke Awal
        </Button>
      </Card>
    </AppShell>
  );
}
