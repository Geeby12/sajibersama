import type {
  AllocationItemPlan,
  AllocationPlan,
  MatchingResult,
  RecommendationStrategy,
  RFQ,
} from "@/types/domain";
import { calculateFeeBreakdown } from "./fee.service";

/**
 * Deterministic allocation engine enforcing hard constraints:
 * - Never exceeds seller offered capacity
 * - Respects verification, date availability, service area, packaging compatibility
 * - Respects budget constraint (unit price & total food budget)
 * - Explicitly reports shortfall if combined eligible capacity < requested quantity
 */
export function buildRecommendedAllocation(params: {
  rfq: RFQ;
  matches: MatchingResult[];
  strategy: RecommendationStrategy;
  platformFeePercent: number;
  maxSellers?: number;
}): AllocationPlan {
  const { rfq, matches, strategy, platformFeePercent, maxSellers = 4 } = params;
  const eligible = matches.filter((m) => m.eligible);

  // Check if single seller can satisfy full order cleanly under OPTIMAL_PRICE
  const fullCapacitySellers = eligible.filter(
    (m) => m.quotation.offeredQuantity >= rfq.quantity
  );

  let selectedItems: AllocationItemPlan[] = [];
  let remaining = rfq.quantity;

  if (strategy === "OPTIMAL_PRICE" && fullCapacitySellers.length > 0) {
    const best = fullCapacitySellers[0];
    selectedItems = [
      {
        quotationId: best.quotation.id,
        sellerId: best.seller.id,
        sellerName: best.seller.businessName,
        businessType: best.seller.businessType,
        offeredMenu: best.quotation.offeredMenu,
        allocatedQuantity: rfq.quantity,
        offeredCapacity: best.quotation.offeredQuantity,
        unitPrice: best.quotation.unitPrice,
        deliveryFee: best.quotation.deliveryFee,
        subtotal: rfq.quantity * best.quotation.unitPrice,
        score: best.score,
        reasons: best.reasons,
      },
    ];
    remaining = 0;
  } else {
    // Collective allocation ordered by strategy
    const ordered = [...eligible].sort((a, b) => {
      if (strategy === "OPTIMAL_PRICE") {
        if (a.quotation.unitPrice !== b.quotation.unitPrice) {
          return a.quotation.unitPrice - b.quotation.unitPrice;
        }
        return b.score - a.score;
      }
      // INCLUSIVE_FAIRNESS: prioritize highest fairness-weighted score & lower monthly orders
      if (b.score !== a.score) return b.score - a.score;
      return a.seller.monthlyOrdersCount - b.seller.monthlyOrdersCount;
    });

    const pool = ordered.slice(0, maxSellers);
    const totalPoolCap = pool.reduce((sum, m) => sum + m.quotation.offeredQuantity, 0);

    if (strategy === "INCLUSIVE_FAIRNESS" && pool.length >= 2 && totalPoolCap >= rfq.quantity) {
      // Distribute evenly up to each seller's capacity so micro sellers share meaningfully
      const targetShare = Math.floor(rfq.quantity / pool.length);
      const allocMap = new Map<string, number>();

      for (const candidate of pool) {
        const take = Math.min(candidate.quotation.offeredQuantity, targetShare, remaining);
        // Round to multiples of 10 when possible for neat kitchen batching
        const neatTake = take >= 50 ? Math.floor(take / 10) * 10 : take;
        allocMap.set(candidate.quotation.id, neatTake);
        remaining -= neatTake;
      }

      // Fill remainder by score order without exceeding individual capacity
      for (const candidate of pool) {
        if (remaining <= 0) break;
        const current = allocMap.get(candidate.quotation.id) ?? 0;
        const headroom = candidate.quotation.offeredQuantity - current;
        if (headroom > 0) {
          const add = Math.min(headroom, remaining);
          allocMap.set(candidate.quotation.id, current + add);
          remaining -= add;
        }
      }

      for (const candidate of pool) {
        const qty = allocMap.get(candidate.quotation.id) ?? 0;
        if (qty <= 0) continue;
        selectedItems.push({
          quotationId: candidate.quotation.id,
          sellerId: candidate.seller.id,
          sellerName: candidate.seller.businessName,
          businessType: candidate.seller.businessType,
          offeredMenu: candidate.quotation.offeredMenu,
          allocatedQuantity: qty,
          offeredCapacity: candidate.quotation.offeredQuantity,
          unitPrice: candidate.quotation.unitPrice,
          deliveryFee: candidate.quotation.deliveryFee,
          subtotal: qty * candidate.quotation.unitPrice,
          score: candidate.score,
          reasons: candidate.reasons,
        });
      }
    } else {
      for (const candidate of pool) {
        if (remaining <= 0) break;
        const take = Math.min(candidate.quotation.offeredQuantity, remaining);
        if (take <= 0) continue;
        selectedItems.push({
          quotationId: candidate.quotation.id,
          sellerId: candidate.seller.id,
          sellerName: candidate.seller.businessName,
          businessType: candidate.seller.businessType,
          offeredMenu: candidate.quotation.offeredMenu,
          allocatedQuantity: take,
          offeredCapacity: candidate.quotation.offeredQuantity,
          unitPrice: candidate.quotation.unitPrice,
          deliveryFee: candidate.quotation.deliveryFee,
          subtotal: take * candidate.quotation.unitPrice,
          score: candidate.score,
          reasons: candidate.reasons,
        });
        remaining -= take;
      }
    }
  }

  return recalculateAllocationPlan({
    rfq,
    items: selectedItems,
    strategy,
    platformFeePercent,
  });
}

export function recalculateAllocationPlan(params: {
  rfq: RFQ;
  items: AllocationItemPlan[];
  strategy: RecommendationStrategy;
  platformFeePercent: number;
}): AllocationPlan {
  const { rfq, items, strategy, platformFeePercent } = params;
  const activeItems = items.filter((item) => item.allocatedQuantity > 0);
  const allocatedQuantity = activeItems.reduce((sum, i) => sum + i.allocatedQuantity, 0);
  const shortfallQuantity = Math.max(0, rfq.quantity - allocatedQuantity);
  const subtotal = activeItems.reduce(
    (sum, i) => sum + i.allocatedQuantity * i.unitPrice,
    0
  );
  const deliveryTotal = activeItems.reduce((sum, i) => sum + i.deliveryFee, 0);
  const fees = calculateFeeBreakdown({
    subtotal,
    deliveryTotal,
    platformFeePercent,
  });
  const maxBudgetTotal = rfq.quantity * rfq.maxBudgetPerUnit;
  const withinBudget = subtotal <= maxBudgetTotal;
  const noOverCapacity = activeItems.every((i) => i.allocatedQuantity <= i.offeredCapacity);
  const feasible = shortfallQuantity === 0 && withinBudget && noOverCapacity && activeItems.length > 0;

  const explanation: string[] = [];
  if (activeItems.length === 1 && feasible) {
    explanation.push("Satu UMKM terverifikasi mampu memenuhi seluruh kuantitas permintaan.");
  } else if (activeItems.length > 1) {
    explanation.push(
      `Pesanan dibagi ke ${activeItems.length} UMKM terverifikasi (${activeItems
        .map((i) => i.allocatedQuantity)
        .join(" + ")} = ${allocatedQuantity} paket).`
    );
  }
  explanation.push(
    strategy === "INCLUSIVE_FAIRNESS"
      ? "Mode Pemerataan Inklusif memprioritaskan pembagian porsi yang adil bagi UMKM mikro terverifikasi tanpa melebihi kapasitas & anggaran."
      : "Mode Harga Optimal meminimalkan harga satuan total di antara seller yang lolos seluruh syarat kelayakan."
  );
  if (!withinBudget) {
    explanation.push("Subtotal makanan melebihi batas anggaran RFQ — diperlukan penyesuaian atau persetujuan buyer.");
  }
  if (shortfallQuantity > 0) {
    explanation.push(`Masih terdapat kekurangan ${shortfallQuantity} paket dari total kebutuhan.`);
  }
  explanation.push("Rekomendasi sistem — wajib diperiksa dan disetujui buyer sebelum order dibuat.");

  return {
    mode: activeItems.length > 1 ? "COLLECTIVE" : "SINGLE",
    strategy,
    feasible,
    requestedQuantity: rfq.quantity,
    allocatedQuantity,
    shortfallQuantity,
    withinBudget,
    maxBudgetTotal,
    items: activeItems.map((i) => ({
      ...i,
      subtotal: i.allocatedQuantity * i.unitPrice,
    })),
    subtotal: fees.subtotal,
    deliveryTotal: fees.deliveryTotal,
    platformFeeRate: fees.platformFeeRate,
    platformFee: fees.platformFee,
    grandTotal: fees.grandTotal,
    explanation,
  };
}
