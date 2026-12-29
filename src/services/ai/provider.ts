import { z } from "zod";
import { addDaysISO } from "@/lib/format";

export const rfqDraftSchema = z.object({
  title: z.string().min(3),
  eventType: z.enum(["iftar", "sahur", "seminar", "office_meeting", "community"]),
  foodCategory: z.enum(["meal_box", "snack_box", "catering", "takjil"]),
  quantity: z.number().int().positive().max(10000),
  menuKeywords: z.array(z.string()).min(1),
  menuRequirements: z.string().min(3),
  maxBudgetPerUnit: z.number().int().positive().max(500000),
  deliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  city: z.string().min(2),
  district: z.string().min(2),
  needsConfirmation: z.array(z.string()),
  provider: z.enum(["MOCK_DETERMINISTIC", "GEMINI"]),
  notes: z.string(),
});

export type ParsedRFQDraft = z.infer<typeof rfqDraftSchema>;

export interface AIProvider {
  name: string;
  parseRfqText(input: string, referenceDateISO: string): Promise<ParsedRFQDraft>;
}

/**
 * Deterministic mock/rule-based Indonesian RFQ parser.
 * Works with ZERO API keys. Never publishes an RFQ automatically.
 * Ambiguous fields (like "lusa", "besok", or missing budget/district) are flagged in needsConfirmation.
 */
export class MockAIProvider implements AIProvider {
  name = "MOCK_DETERMINISTIC";

  async parseRfqText(input: string, referenceDateISO: string): Promise<ParsedRFQDraft> {
    const clean = input.trim();
    const lower = clean.toLowerCase();
    const needsConfirmation: string[] = [];

    // Quantity detection (e.g. "500 paket", "250 box", "150 porsi")
    const qtyMatch = lower.match(/(\d{1,5})\s*(paket|box|boks|porsi|pax|kotak)/i);
    const quantity = qtyMatch ? Number(qtyMatch[1]) : 100;
    if (!qtyMatch) {
      needsConfirmation.push("Jumlah paket tidak ditemukan secara eksplisit — mohon periksa.");
    }

    // Budget per unit (e.g. "Rp15.000", "15.000", "15rb", "20 ribu")
    let maxBudgetPerUnit = 15000;
    const rpMatch = lower.match(/rp\s*\.?\s*(\d{1,3}(?:\.\d{3})+|\d{4,6})/i);
    const rbMatch = lower.match(/(\d{1,3})\s*(rb|ribu|k)\b/i);
    if (rpMatch) {
      maxBudgetPerUnit = Number(rpMatch[1].replace(/\./g, ""));
    } else if (rbMatch) {
      maxBudgetPerUnit = Number(rbMatch[1]) * 1000;
    } else {
      needsConfirmation.push("Anggaran maksimal per paket tidak terdeteksi — menggunakan contoh Rp15.000.");
    }

    // Relative date detection (strictly anchored to referenceDateISO)
    let deliveryDate = addDaysISO(referenceDateISO, 2);
    if (lower.includes("lusa")) {
      deliveryDate = addDaysISO(referenceDateISO, 2);
      needsConfirmation.push(`Kata "lusa" diterjemahkan menjadi ${deliveryDate} — mohon konfirmasi.`);
    } else if (lower.includes("besok")) {
      deliveryDate = addDaysISO(referenceDateISO, 1);
      needsConfirmation.push(`Kata "besok" diterjemahkan menjadi ${deliveryDate} — mohon konfirmasi.`);
    } else if (lower.includes("hari ini")) {
      deliveryDate = addDaysISO(referenceDateISO, 0);
      needsConfirmation.push(`Kata "hari ini" diterjemahkan menjadi ${deliveryDate} — mohon pastikan waktu produksi mencukupi.`);
    } else {
      const dateMatch = clean.match(/(\d{4}-\d{2}-\d{2})/);
      if (dateMatch) {
        deliveryDate = dateMatch[1];
      } else {
        needsConfirmation.push(`Tanggal pengiriman belum jelas — diisi sementara ${deliveryDate}.`);
      }
    }

    // Event type
    let eventType: ParsedRFQDraft["eventType"] = "community";
    if (lower.includes("buka") || lower.includes("iftar") || lower.includes("takjil") || lower.includes("berbuka")) {
      eventType = "iftar";
    } else if (lower.includes("sahur")) {
      eventType = "sahur";
    } else if (lower.includes("seminar") || lower.includes("kampus") || lower.includes("workshop")) {
      eventType = "seminar";
    } else if (lower.includes("rapat") || lower.includes("kantor") || lower.includes("meeting")) {
      eventType = "office_meeting";
    }

    // Food category
    let foodCategory: ParsedRFQDraft["foodCategory"] = "meal_box";
    if (lower.includes("snack")) {
      foodCategory = "snack_box";
    } else if (lower.includes("takjil") || lower.includes("kolak")) {
      foodCategory = "takjil";
    } else if (lower.includes("prasmanan") || lower.includes("katering")) {
      foodCategory = "catering";
    }

    // Menu keywords extraction (simple dictionary check — no hallucinated dishes)
    const knownTokens = [
      "nasi",
      "ayam bakar",
      "ayam goreng",
      "rendang",
      "ikan",
      "sayur",
      "tahu",
      "tempe",
      "sambal",
      "kurma",
      "kolak",
      "snack",
      "risol",
      "kue",
      "air mineral",
      "buah",
    ];
    const menuKeywords = knownTokens.filter((token) => lower.includes(token));
    if (menuKeywords.length === 0) {
      menuKeywords.push(foodCategory === "snack_box" ? "snack" : "nasi");
      needsConfirmation.push("Rincian menu belum spesifik — mohon lengkapi lauk & kemasan.");
    }

    // Location (initial pilot market: Bekasi)
    const city = lower.includes("bekasi")
      ? "Bekasi"
      : lower.includes("jakarta")
      ? "Jakarta"
      : "Bekasi";
    if (!lower.includes("bekasi") && !lower.includes("jakarta")) {
      needsConfirmation.push("Kota tujuan belum disebutkan — diisi sementara Bekasi (area uji awal).");
    }

    const districtList = [
      "Bekasi Timur",
      "Bekasi Barat",
      "Bekasi Selatan",
      "Bekasi Utara",
      "Rawalumbu",
      "Pondok Gede",
      "Jatiasih",
    ];
    const foundDistrict = districtList.find((d) => lower.includes(d.toLowerCase()));
    const district = foundDistrict ?? "Bekasi Timur";
    if (!foundDistrict) {
      needsConfirmation.push(`Kecamatan belum spesifik — diisi sementara ${district}, mohon pilih alamat lengkap.`);
    }

    const eventLabelMap: Record<ParsedRFQDraft["eventType"], string> = {
      iftar: "Buka Puasa",
      sahur: "Sahur Bersama",
      seminar: "Konsumsi Seminar",
      office_meeting: "Konsumsi Rapat",
      community: "Acara Komunitas",
    };

    const draft: ParsedRFQDraft = {
      title: `${eventLabelMap[eventType]} — ${quantity} ${foodCategory === "snack_box" ? "Snack Box" : "Paket Makanan"}`,
      eventType,
      foodCategory,
      quantity,
      menuKeywords,
      menuRequirements: clean,
      maxBudgetPerUnit,
      deliveryDate,
      city,
      district,
      needsConfirmation,
      provider: "MOCK_DETERMINISTIC",
      notes:
        "Hasil parsing menggunakan MockAIProvider deterministik (tanpa API key). Harap periksa dan konfirmasi seluruh kolom sebelum menerbitkan RFQ.",
    };

    return rfqDraftSchema.parse(draft);
  }
}

export function getAIProvider(): AIProvider {
  return new MockAIProvider();
}
