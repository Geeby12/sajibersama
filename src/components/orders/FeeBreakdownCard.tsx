import React from "react";
import { ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { formatIDR } from "@/lib/format";

export function FeeBreakdownCard({
  subtotal,
  deliveryTotal,
  platformFeeRate,
  platformFee,
  grandTotal,
  compact = false,
}: {
  subtotal: number;
  deliveryTotal: number;
  platformFeeRate: number;
  platformFee: number;
  grandTotal: number;
  compact?: boolean;
}) {
  return (
    <Card className={compact ? "p-4 space-y-2.5" : "space-y-3"}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-foreground">Rincian Biaya Transparan</h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-900">
          <ShieldCheck className="h-3 w-3" /> Tanpa markup tersembunyi
        </span>
      </div>

      <dl className="space-y-2 text-sm">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-foreground-muted">Subtotal makanan (ke UMKM)</dt>
          <dd className="font-mono font-medium tabular-nums">{formatIDR(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-foreground-muted">Total biaya pengiriman</dt>
          <dd className="font-mono font-medium tabular-nums">{formatIDR(deliveryTotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-foreground-muted">
            Biaya layanan platform ({platformFeeRate}%)
            <span className="ml-1 text-[10px] font-semibold text-gold-700">• bukan pajak</span>
          </dt>
          <dd className="font-mono font-medium tabular-nums">{formatIDR(platformFee)}</dd>
        </div>
        <div className="border-t border-border pt-2 flex items-center justify-between gap-2">
          <dt className="font-bold text-foreground">Total Keseluruhan</dt>
          <dd className="font-mono text-base font-bold text-emerald-900 tabular-nums">
            {formatIDR(grandTotal)}
          </dd>
        </div>
      </dl>

      <p className="rounded-lg bg-surface-muted px-3 py-2 text-[11px] leading-relaxed text-foreground-muted">
        Biaya layanan platform terpisah dari pajak. Pajak bukan keuntungan platform dan mengikuti
        ketentuan yang berlaku. Pembayaran pada prototype berstatus simulasi / bukti transfer manual.
      </p>
    </Card>
  );
}
