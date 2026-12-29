import type {
  MatchingResult,
  Quotation,
  RecommendationStrategy,
  RFQ,
  SellerProfile,
} from "@/types/domain";

/**
 * Deterministic seller/quotation matching with human-readable reasons.
 * No invented data: uses only attributes present in RFQ, Quotation, and SellerProfile.
 */
export function evaluateQuotations(params: {
  rfq: RFQ;
  quotations: Quotation[];
  sellers: SellerProfile[];
  strategy: RecommendationStrategy;
}): MatchingResult[] {
  const { rfq, quotations, sellers, strategy } = params;
  const sellerMap = new Map(sellers.map((s) => [s.id, s]));
  const rfqKeywords = rfq.menuKeywords.map((k) => k.toLowerCase());

  const results = quotations
    .filter((q) => q.rfqId === rfq.id && q.status !== "WITHDRAWN")
    .map((quotation): MatchingResult => {
      const seller = sellerMap.get(quotation.sellerId);
      if (!seller) {
        return {
          quotation,
          seller: {
            id: quotation.sellerId,
            businessName: "UMKM Tidak Ditemukan",
            ownerName: "-",
            businessType: "Mikro",
            description: "",
            city: "",
            district: "",
            serviceRadiusKm: 0,
            serviceAreas: [],
            categories: [],
            dailyCapacity: 0,
            monthlyOrdersCount: 0,
            completedOrdersCount: 0,
            verificationStatus: "UNVERIFIED",
            verifiedDocuments: [],
            averageRating: 0,
            onTimeRate: 0,
            indicativePriceRange: "-",
            isDemo: true,
          },
          eligible: false,
          ineligibilityReasons: ["Profil seller tidak tersedia di basis data."],
          score: 0,
          scoreBreakdown: {
            menuFit: 0,
            priceFit: 0,
            locationFit: 0,
            reliability: 0,
            fairnessBoost: 0,
          },
          reasons: [],
        };
      }

      const ineligibilityReasons: string[] = [];
      if (seller.verificationStatus !== "VERIFIED") {
        ineligibilityReasons.push(
          `Status verifikasi seller masih ${seller.verificationStatus} (wajib VERIFIED admin).`
        );
      }
      if (quotation.offeredQuantity <= 0) {
        ineligibilityReasons.push("Kuantitas penawaran tidak valid.");
      }
      if (!quotation.availableOnDate) {
        ineligibilityReasons.push("Seller tidak tersedia pada tanggal pengiriman.");
      }
      if (!quotation.compatiblePackaging) {
        ineligibilityReasons.push("Spesifikasi kemasan belum kompatibel dengan kebutuhan RFQ.");
      }
      const servesCity = seller.serviceAreas.some(
        (area) =>
          area.toLowerCase().includes(rfq.city.toLowerCase()) ||
          area.toLowerCase().includes(rfq.district.toLowerCase())
      );
      if (!servesCity) {
        ineligibilityReasons.push(`Area layanan seller belum mencakup ${rfq.city}.`);
      }
      if (quotation.unitPrice > rfq.maxBudgetPerUnit) {
        ineligibilityReasons.push(
          `Harga satuan Rp${quotation.unitPrice.toLocaleString("id-ID")} melebihi batas anggaran Rp${rfq.maxBudgetPerUnit.toLocaleString("id-ID")}.`
        );
      }

      // Menu fit score (0..25)
      const haystack = `${quotation.offeredMenu} ${quotation.specifications}`.toLowerCase();
      const matchedKeywords = rfqKeywords.filter((kw) => haystack.includes(kw));
      const menuFit =
        rfqKeywords.length === 0
          ? 20
          : Math.round((matchedKeywords.length / rfqKeywords.length) * 25);

      // Price fit score (0..30)
      const ratio = Math.min(1, Math.max(0, quotation.unitPrice / rfq.maxBudgetPerUnit));
      const priceFit = Math.round((1 - ratio * 0.6) * 30);

      // Location fit score (0..15)
      const districtExact = seller.district.toLowerCase() === rfq.district.toLowerCase();
      const locationFit = districtExact ? 15 : servesCity ? 12 : 0;

      // Reliability score (0..20)
      const reliability = Math.round(
        (seller.onTimeRate / 100) * 12 + (seller.averageRating / 5) * 8
      );

      // Fairness boost (0..20 in INCLUSIVE_FAIRNESS mode, 0..5 in OPTIMAL_PRICE)
      const isMicro = seller.businessType === "Mikro" || seller.businessType === "Rumahan";
      const lowOrderFactor = Math.max(0, 1 - seller.monthlyOrdersCount / 10);
      const fairnessBoost =
        strategy === "INCLUSIVE_FAIRNESS"
          ? Math.round((isMicro ? 10 : 3) + lowOrderFactor * 10)
          : Math.round(isMicro ? 3 : 0);

      const rawScore =
        strategy === "OPTIMAL_PRICE"
          ? Math.round(priceFit * 1.2 + menuFit + locationFit + reliability + fairnessBoost)
          : Math.round(priceFit * 0.8 + menuFit + locationFit + reliability + fairnessBoost);

      const score = Math.min(100, Math.max(0, rawScore));

      const reasons: string[] = [];
      if (servesCity) {
        reasons.push(
          districtExact
            ? `Lokasi tepat di ${seller.district}, ${seller.city}`
            : `Melayani wilayah ${rfq.city}`
        );
      }
      if (matchedKeywords.length > 0) {
        reasons.push(`Menu sesuai kata kunci: ${matchedKeywords.join(", ")}`);
      }
      if (quotation.unitPrice <= rfq.maxBudgetPerUnit) {
        reasons.push(`Harga sesuai anggaran (≤ Rp${rfq.maxBudgetPerUnit.toLocaleString("id-ID")}/paket)`);
      }
      reasons.push(`Kapasitas ditawarkan: ${quotation.offeredQuantity} paket`);
      if (strategy === "INCLUSIVE_FAIRNESS" && isMicro && seller.monthlyOrdersCount <= 3) {
        reasons.push(
          `Prioritas pemerataan UMKM mikro (${seller.monthlyOrdersCount} order bulan ini)`
        );
      }

      return {
        quotation,
        seller,
        eligible: ineligibilityReasons.length === 0,
        ineligibilityReasons,
        score,
        scoreBreakdown: {
          menuFit,
          priceFit,
          locationFit,
          reliability,
          fairnessBoost,
        },
        reasons,
      };
    });

  return results.sort((a, b) => {
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    if (strategy === "OPTIMAL_PRICE") {
      if (a.quotation.unitPrice !== b.quotation.unitPrice) {
        return a.quotation.unitPrice - b.quotation.unitPrice;
      }
    }
    return b.score - a.score;
  });
}
