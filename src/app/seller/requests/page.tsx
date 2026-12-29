"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, DemoNotice, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateID, formatIDR } from "@/lib/format";

export default function SellerRequestsPage() {
  const { rfqs, sellers, activeSellerId, quotations, submitQuotation } = useDemoStore();
  const seller = sellers.find((s) => s.id === activeSellerId) ?? sellers[0];
  const openRfqs = rfqs.filter((r) => r.status === "OPEN" || r.status === "QUOTATIONS_RECEIVED");

  const [activeRfqId, setActiveRfqId] = useState<string | null>(null);
  const [menu, setMenu] = useState("");
  const [specs, setSpecs] = useState("");
  const [unitPrice, setUnitPrice] = useState(14000);
  const [qty, setQty] = useState(150);
  const [deliveryFee, setDeliveryFee] = useState(60000);
  const [est, setEst] = useState("16.00 WIB");
  const [notes, setNotes] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  function handleOpenForm(rfqId: string, maxBudget: number, reqQty: number) {
    setActiveRfqId(rfqId);
    setMenu("Paket Sesuai Permintaan (DEMO)");
    setSpecs("Mengikuti standar porsi, kemasan, dan catatan alergi buyer.");
    setUnitPrice(Math.max(1000, maxBudget - 500));
    setQty(Math.min(seller.dailyCapacity, reqQty));
    setSavedMsg(null);
  }

  function handleSubmit(e: React.FormEvent, rfqId: string) {
    e.preventDefault();
    if (qty > seller.dailyCapacity) return;
    submitQuotation({
      rfqId,
      offeredMenu: menu,
      specifications: specs,
      unitPrice,
      offeredQuantity: qty,
      deliveryFee,
      estimatedDelivery: est,
      notes,
    });
    setActiveRfqId(null);
    setSavedMsg("Penawaran berhasil dikirim dan muncul di halaman perbandingan buyer!");
  }

  return (
    <AppShell role="SELLER">
      <PageHeader
        title="Cari Permintaan (RFQ Terbuka)"
        description={`Kapasitas harian tercatat: ${seller.dailyCapacity} paket. Anda tidak dapat menawarkan melebihi kapasitas yang tercatat.`}
      />
      <DemoNotice />

      {savedMsg ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4" />
          {savedMsg}
        </div>
      ) : null}

      <div className="space-y-4">
        {openRfqs.map((rfq) => {
          const alreadyQuoted = quotations.some(
            (q) => q.rfqId === rfq.id && q.sellerId === seller.id
          );
          const isOpen = activeRfqId === rfq.id;
          return (
            <Card key={rfq.id} className="space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-900">{rfq.code}</span>
                    <StatusBadge status={rfq.status} />
                    {alreadyQuoted ? <Badge variant="emerald">Sudah Menawar</Badge> : null}
                  </div>
                  <h2 className="text-base font-bold">{rfq.title}</h2>
                  <p className="text-xs text-foreground-muted">{rfq.menuRequirements}</p>
                  <p className="text-xs font-medium text-foreground">
                    Kebutuhan {rfq.quantity} paket · Maks {formatIDR(rfq.maxBudgetPerUnit)}/paket ·{" "}
                    {rfq.district}, {rfq.city} · Kirim {formatDateID(rfq.deliveryDate)}
                  </p>
                </div>

                {!isOpen ? (
                  <Button
                    size="sm"
                    variant={alreadyQuoted ? "outline" : "primary"}
                    onClick={() => handleOpenForm(rfq.id, rfq.maxBudgetPerUnit, rfq.quantity)}
                  >
                    <Send className="h-3.5 w-3.5" />
                    {alreadyQuoted ? "Kirim Penawaran Baru" : "Kirim Penawaran"}
                  </Button>
                ) : null}
              </div>

              {isOpen ? (
                <form
                  onSubmit={(e) => handleSubmit(e, rfq.id)}
                  className="space-y-3 rounded-xl border border-emerald-200 bg-background p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold">Nama Menu yang Ditawarkan *</label>
                      <input
                        required
                        value={menu}
                        onChange={(e) => setMenu(e.target.value)}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Harga / Paket (Rp) *</label>
                      <input
                        type="number"
                        min={1000}
                        step={500}
                        required
                        value={unitPrice}
                        onChange={(e) => setUnitPrice(Number(e.target.value))}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Kapasitas Sanggup (maks {seller.dailyCapacity}) *
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={seller.dailyCapacity}
                        required
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Biaya Kirim (Rp)</label>
                      <input
                        type="number"
                        min={0}
                        step={5000}
                        value={deliveryFee}
                        onChange={(e) => setDeliveryFee(Number(e.target.value))}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Estimasi Tiba</label>
                      <input
                        value={est}
                        onChange={(e) => setEst(e.target.value)}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold">Spesifikasi & Catatan</label>
                      <textarea
                        rows={2}
                        value={specs}
                        onChange={(e) => setSpecs(e.target.value)}
                        className="w-full rounded-lg border border-border bg-surface p-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        placeholder="Catatan tambahan (opsional)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="h-9 w-full rounded-lg border border-border bg-surface px-3 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => setActiveRfqId(null)}>
                      Batal
                    </Button>
                    <Button size="sm" type="submit">
                      Ajukan Quotation
                    </Button>
                  </div>
                </form>
              ) : null}
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
