"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  Card,
  DemoNotice,
  PageHeader,
  StatusBadge,
} from "@/components/ui/primitives";
import { FeeBreakdownCard } from "@/components/orders/FeeBreakdownCard";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { evaluateQuotations } from "@/services/matching.service";
import { buildRecommendedAllocation } from "@/services/allocation.service";
import { formatDateID, formatIDR } from "@/lib/format";
import type { RecommendationStrategy } from "@/types/domain";

function BuyerQuotesComparisonContent() {
  const params = useParams<{ rfqId: string }>();
  const router = useRouter();
  const { rfqs, quotations, sellers, settings, createOrderFromPlan } = useDemoStore();
  const [strategy, setStrategy] = useState<RecommendationStrategy>("INCLUSIVE_FAIRNESS");
  const [approvedNotice, setApprovedNotice] = useState<string | null>(null);

  const rfq = rfqs.find((r) => r.id === params.rfqId);

  const matches = useMemo(() => {
    if (!rfq) return [];
    return evaluateQuotations({ rfq, quotations, sellers, strategy });
  }, [rfq, quotations, sellers, strategy]);

  const plan = useMemo(() => {
    if (!rfq) return null;
    return buildRecommendedAllocation({
      rfq,
      matches,
      strategy,
      platformFeePercent: settings.platformFeePercent,
      maxSellers: settings.maxRecommendedSellers,
    });
  }, [rfq, matches, strategy, settings]);

  if (!rfq || !plan) {
    return (
      <AppShell role="BUYER">
        <Card className="py-10 text-center space-y-3">
          <p className="text-base font-bold">RFQ tidak ditemukan</p>
          <Link href="/buyer/requests" className="text-sm font-semibold text-emerald-900 hover:underline">
            ← Kembali ke daftar RFQ
          </Link>
        </Card>
      </AppShell>
    );
  }

  function handleApproveOrder() {
    if (!rfq || !plan || !plan.feasible) return;
    const order = createOrderFromPlan(rfq, plan);
    setApprovedNotice(order.code);
    router.push(`/buyer/orders/${order.id}`);
  }

  return (
    <AppShell role="BUYER">
      <Link href="/buyer/requests" className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-muted hover:text-emerald-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Daftar RFQ
      </Link>

      <PageHeader
        title={`Perbandingan Penawaran — ${rfq.code}`}
        description={`${rfq.title} · Kebutuhan ${rfq.quantity} paket · Maks ${formatIDR(rfq.maxBudgetPerUnit)}/paket · Kirim ${formatDateID(rfq.deliveryDate)}`}
        badge={<StatusBadge status={rfq.status} />}
      />

      <DemoNotice text="Skor kecocokan dan alokasi dihitung secara deterministik berdasarkan data DEMO di atas. Rekomendasi sistem memerlukan persetujuan buyer." />

      {/* Strategy Toggle */}
      <Card className="flex flex-col justify-between gap-4 border-emerald-200 bg-emerald-50/70 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
            <Scale className="h-4 w-4" />
            Mode Rekomendasi Alokasi Kolektif
          </p>
          <p className="text-xs text-emerald-900/80">
            Ubah prioritas tanpa melanggar kapasitas, verifikasi admin, lokasi Bekasi, atau batas anggaran.
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-emerald-200 bg-surface p-1">
          <button
            type="button"
            onClick={() => setStrategy("OPTIMAL_PRICE")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              strategy === "OPTIMAL_PRICE"
                ? "bg-emerald-900 text-white"
                : "text-foreground-muted hover:text-foreground"
            }`}
          >
            Harga Optimal
          </button>
          <button
            type="button"
            onClick={() => setStrategy("INCLUSIVE_FAIRNESS")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              strategy === "INCLUSIVE_FAIRNESS"
                ? "bg-gold-500 text-emerald-950"
                : "text-foreground-muted hover:text-foreground"
            }`}
          >
            Pemerataan Inklusif
          </button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Comparison Cards */}
        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-base font-bold text-foreground">
            Penawaran Masuk ({matches.length})
          </h2>

          {matches.length === 0 ? (
            <Card className="py-10 text-center text-sm text-foreground-muted">
              Belum ada penawaran masuk untuk RFQ ini. Gunakan menu Switch Peran → <strong>Seller</strong> untuk mengirim quotation demo!
            </Card>
          ) : (
            matches.map((m) => {
              const allocated =
                plan.items.find((i) => i.quotationId === m.quotation.id)?.allocatedQuantity ?? 0;
              return (
                <Card
                  key={m.quotation.id}
                  className={`space-y-3 ${
                    allocated > 0 ? "border-emerald-700/50 ring-1 ring-emerald-700/20" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-foreground">
                          {m.seller.businessName}
                        </h3>
                        <Badge variant={m.seller.verificationStatus === "VERIFIED" ? "emerald" : "warning"}>
                          <ShieldCheck className="h-3 w-3" />
                          {m.seller.verificationStatus === "VERIFIED"
                            ? "Terverifikasi (DEMO)"
                            : m.seller.verificationStatus}
                        </Badge>
                        <Badge variant="neutral">Skala {m.seller.businessType}</Badge>
                      </div>
                      <p className="mt-1 text-xs font-medium text-emerald-900">
                        {m.quotation.offeredMenu}
                      </p>
                      <p className="text-xs text-foreground-muted">{m.quotation.specifications}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-base font-bold text-foreground tabular-nums">
                        {formatIDR(m.quotation.unitPrice)}
                        <span className="text-[11px] font-normal text-foreground-muted">/pkt</span>
                      </p>
                      <p className="text-[11px] text-foreground-muted">
                        Ongkir: {formatIDR(m.quotation.deliveryFee)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-background p-2.5 text-xs">
                    <div>
                      <p className="text-[10px] text-foreground-muted">Kapasitas</p>
                      <p className="font-mono font-bold">{m.quotation.offeredQuantity} pkt</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-foreground-muted">Skor Kecocokan</p>
                      <p className="font-mono font-bold text-emerald-900">{m.score}/100</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-foreground-muted">Alokasi Rencana</p>
                      <p className="font-mono font-bold text-gold-700">
                        {allocated > 0 ? `${allocated} pkt` : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-foreground-muted">Alasan rekomendasi sistem:</p>
                    <ul className="space-y-0.5 text-foreground">
                      {m.reasons.map((r) => (
                        <li key={r} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{r}</span>
                        </li>
                      ))}
                      {m.ineligibilityReasons.map((r) => (
                        <li key={r} className="flex items-start gap-1.5 text-rose-700">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Right: Allocation Preview + Transparent Fees */}
        <div className="space-y-4 lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-20">
            <Card className="space-y-3 border-gold-400/50">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                  <Sparkles className="h-4 w-4 text-gold-600" />
                  Rekomendasi {plan.mode === "COLLECTIVE" ? "Kolektif" : "Tunggal"}
                </h2>
                <Badge variant={plan.feasible ? "emerald" : "danger"}>
                  {plan.feasible ? "Layak (Memenuhi Constraint)" : "Perlu Penyesuaian"}
                </Badge>
              </div>

              <p className="rounded-lg bg-gold-50 px-3 py-2 text-[11px] font-medium text-gold-700">
                Rekomendasi sistem — perlu persetujuan buyer sebelum order dibuat.
              </p>

              <div className="space-y-2">
                {plan.items.map((item) => (
                  <div
                    key={item.quotationId}
                    className="rounded-xl border border-border bg-background p-3 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{item.sellerName}</span>
                      <span className="font-mono text-emerald-900">
                        {item.allocatedQuantity} / {item.offeredCapacity} pkt
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className="h-full rounded-full bg-emerald-800"
                        style={{
                          width: `${Math.min(100, Math.round((item.allocatedQuantity / rfq.quantity) * 100))}%`,
                        }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between text-[11px] text-foreground-muted">
                      <span>{formatIDR(item.unitPrice)}/pkt + ongkir {formatIDR(item.deliveryFee)}</span>
                      <span className="font-mono font-semibold text-foreground">
                        {formatIDR(item.subtotal)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-2.5 text-xs">
                <span className="text-foreground-muted">Total Kuantitas Teralokasi</span>
                <span className="font-mono font-bold text-foreground">
                  {plan.allocatedQuantity} / {plan.requestedQuantity} paket
                </span>
              </div>

              <ul className="space-y-1 text-[11px] text-foreground-muted">
                {plan.explanation.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </Card>

            <FeeBreakdownCard
              subtotal={plan.subtotal}
              deliveryTotal={plan.deliveryTotal}
              platformFeeRate={plan.platformFeeRate}
              platformFee={plan.platformFee}
              grandTotal={plan.grandTotal}
              compact
            />

            {approvedNotice ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                Order {approvedNotice} berhasil dibuat! Mengarahkan...
              </div>
            ) : null}

            <Button
              size="lg"
              className="w-full"
              disabled={!plan.feasible || rfq.status === "ORDER_CREATED"}
              onClick={handleApproveOrder}
            >
              <CheckCircle2 className="h-4 w-4" />
              {rfq.status === "ORDER_CREATED"
                ? "Order Sudah Dibuat untuk RFQ Ini"
                : "Setujui Alokasi & Buat Order"}
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function BuyerQuotesComparisonPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-foreground-muted">Memuat perbandingan penawaran...</div>}>
      <BuyerQuotesComparisonContent />
    </Suspense>
  );
}
