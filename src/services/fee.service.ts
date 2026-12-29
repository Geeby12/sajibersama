export interface FeeBreakdown {
  subtotal: number;
  deliveryTotal: number;
  platformFeeRate: number;
  platformFee: number;
  grandTotal: number;
  taxNotice: string;
}

/**
 * Deterministic platform fee calculation.
 * NOTE: Platform fee is a transparent service fee, NEVER labelled or treated as tax.
 */
export function calculateFeeBreakdown(params: {
  subtotal: number;
  deliveryTotal: number;
  platformFeePercent: number;
}): FeeBreakdown {
  const safeSubtotal = Math.max(0, Math.round(params.subtotal));
  const safeDelivery = Math.max(0, Math.round(params.deliveryTotal));
  const safePercent = Math.min(25, Math.max(0, params.platformFeePercent));

  const platformFee = Math.round((safeSubtotal * safePercent) / 100);
  const grandTotal = safeSubtotal + safeDelivery + platformFee;

  return {
    subtotal: safeSubtotal,
    deliveryTotal: safeDelivery,
    platformFeeRate: safePercent,
    platformFee,
    grandTotal,
    taxNotice:
      "Biaya layanan platform (bukan pajak). Kewajiban pajak dihitung terpisah sesuai ketentuan yang berlaku.",
  };
}
