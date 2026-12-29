"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, DemoNotice, PageHeader } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { getAIProvider } from "@/services/ai/provider";
import type { RFQ } from "@/types/domain";
import { formatIDR } from "@/lib/format";

const SAMPLE_BRIEF =
  "Saya perlu 500 paket nasi ayam bakar, anggaran maksimal Rp15.000 per paket, dikirim lusa ke Bekasi Timur untuk buka puasa.";

export default function NewRFQPage() {
  const router = useRouter();
  const { createRFQ } = useDemoStore();

  const [brief, setBrief] = useState(SAMPLE_BRIEF);
  const [parsing, setParsing] = useState(false);
  const [confirmFlags, setConfirmFlags] = useState<string[]>([]);
  const [providerLabel, setProviderLabel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("Buka Puasa Bersama — 500 Paket Nasi Ayam Bakar");
  const [eventType, setEventType] = useState<RFQ["eventType"]>("iftar");
  const [foodCategory, setFoodCategory] = useState<RFQ["foodCategory"]>("meal_box");
  const [quantity, setQuantity] = useState(500);
  const [maxBudgetPerUnit, setMaxBudgetPerUnit] = useState(15000);
  const [deliveryDate, setDeliveryDate] = useState("2027-03-14");
  const [deliveryTimeWindow, setDeliveryTimeWindow] = useState("16.00 – 17.00 WIB");
  const [city, setCity] = useState("Bekasi");
  const [district, setDistrict] = useState("Bekasi Timur");
  const [destinationAddress, setDestinationAddress] = useState(
    "Jl. Chairil Anwar No. 18 (Contoh), Bekasi Timur"
  );
  const [menuRequirements, setMenuRequirements] = useState(
    "Nasi putih, ayam bakar, tahu/tempe, lalapan, sambal terpisah, dan air mineral."
  );
  const [packagingRequirements, setPackagingRequirements] = useState(
    "Kotak kertas food-grade, sendok tisu tertutup, stiker kode batch."
  );
  const [dietaryNotes, setDietaryNotes] = useState("Tanpa kacang pada sambal.");
  const [reviewed, setReviewed] = useState(false);

  async function handleParseBrief() {
    setError(null);
    if (brief.trim().length < 8) {
      setError("Tuliskan deskripsi kebutuhan minimal 8 karakter.");
      return;
    }
    setParsing(true);
    try {
      const provider = getAIProvider();
      const draft = await provider.parseRfqText(brief, new Date().toISOString());
      setTitle(draft.title);
      setEventType(draft.eventType);
      setFoodCategory(draft.foodCategory);
      setQuantity(draft.quantity);
      setMaxBudgetPerUnit(draft.maxBudgetPerUnit);
      setDeliveryDate(draft.deliveryDate);
      setCity(draft.city);
      setDistrict(draft.district);
      setMenuRequirements(draft.menuRequirements);
      setConfirmFlags(draft.needsConfirmation);
      setProviderLabel(draft.provider);
      setReviewed(false);
    } catch {
      setError("Gagal memproses teks otomatis. Silakan isi form secara manual.");
    } finally {
      setParsing(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (quantity <= 0 || maxBudgetPerUnit <= 0) {
      setError("Jumlah paket dan anggaran maksimal harus lebih besar dari nol.");
      return;
    }
    if (!reviewed) {
      setError("Harap centang konfirmasi pemeriksaan sebelum menerbitkan RFQ.");
      return;
    }

    const keywords = ["nasi", "ayam bakar", "ayam", "snack", "kue", "tahu", "tempe", "sambal", "takjil"]
      .filter((kw) => menuRequirements.toLowerCase().includes(kw));

    const created = createRFQ({
      title,
      eventType,
      foodCategory,
      description: menuRequirements,
      menuRequirements,
      menuKeywords: keywords.length > 0 ? keywords : ["nasi"],
      quantity,
      maxBudgetPerUnit,
      deliveryDate,
      deliveryTimeWindow,
      destinationAddress,
      city,
      district,
      packagingRequirements,
      dietaryNotes,
      documentRequirements: "Profil UMKM terverifikasi admin (DEMO).",
    });

    router.push(`/buyer/requests/${created.id}`);
  }

  return (
    <AppShell role="BUYER">
      <PageHeader
        title="Buat Permintaan Pesanan (RFQ)"
        description="Gunakan asisten teks terstruktur (MockAIProvider) atau isi formulir secara langsung. Anda selalu meninjau & mengonfirmasi sebelum RFQ diterbitkan."
      />

      <DemoNotice text="RFQ baru disimpan di browser (localStorage) untuk simulasi alur end-to-end Milestone 1." />

      {/* Natural Language Draft Assistant */}
      <Card className="space-y-3 border-emerald-200 bg-emerald-50/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-900" />
            <h2 className="text-sm font-bold text-emerald-950">
              Asisten Draft RFQ (Bahasa Sehari-hari)
            </h2>
          </div>
          <Badge variant="emerald">Default: Mock Deterministik · Tanpa API Key</Badge>
        </div>

        <textarea
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          rows={2}
          className="w-full rounded-xl border border-emerald-200 bg-surface p-3 text-sm outline-none focus:border-emerald-800"
          placeholder="Contoh: Saya perlu 500 paket nasi ayam bakar, maksimal Rp15.000/paket, dikirim lusa ke Bekasi Timur..."
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-emerald-900/75">
            AI tidak pernah menerbitkan RFQ otomatis — hasil parsing selalu harus Anda konfirmasi.
          </p>
          <Button size="sm" onClick={handleParseBrief} disabled={parsing}>
            <Sparkles className="h-3.5 w-3.5" />
            {parsing ? "Memproses..." : "Ubah ke Draft Terstruktur"}
          </Button>
        </div>

        {confirmFlags.length > 0 ? (
          <div className="rounded-xl border border-gold-400/50 bg-gold-50 p-3 text-xs text-gold-700 space-y-1">
            <p className="flex items-center gap-1.5 font-bold">
              <AlertTriangle className="h-3.5 w-3.5" />
              Kolom yang perlu dikonfirmasi ({providerLabel}):
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              {confirmFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </Card>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Card className="space-y-4">
          <h2 className="text-base font-bold text-foreground">1. Detail Kegiatan & Menu</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="rfq-title" className="mb-1 block text-xs font-semibold">
                Nama Kegiatan / Permintaan *
              </label>
              <input
                id="rfq-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <div>
              <label htmlFor="event-type" className="mb-1 block text-xs font-semibold">
                Jenis Kebutuhan
              </label>
              <select
                id="event-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value as RFQ["eventType"])}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              >
                <option value="iftar">Buka Puasa (Ramadan)</option>
                <option value="sahur">Sahur Bersama (Ramadan)</option>
                <option value="office_meeting">Konsumsi Rapat / Kantor</option>
                <option value="seminar">Seminar / Kampus</option>
                <option value="community">Kegiatan Komunitas</option>
              </select>
            </div>

            <div>
              <label htmlFor="food-cat" className="mb-1 block text-xs font-semibold">
                Kategori Makanan
              </label>
              <select
                id="food-cat"
                value={foodCategory}
                onChange={(e) => setFoodCategory(e.target.value as RFQ["foodCategory"])}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              >
                <option value="meal_box">Nasi Box / Paket Makan</option>
                <option value="snack_box">Snack Box</option>
                <option value="takjil">Takjil</option>
                <option value="catering">Katering Acara</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="menu-req" className="mb-1 block text-xs font-semibold">
                Deskripsi Menu & Spesifikasi *
              </label>
              <textarea
                id="menu-req"
                required
                rows={3}
                value={menuRequirements}
                onChange={(e) => setMenuRequirements(e.target.value)}
                className="w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-base font-bold text-foreground">2. Kuantitas, Anggaran & Jadwal</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="qty" className="mb-1 block text-xs font-semibold">
                Jumlah Paket *
              </label>
              <input
                id="qty"
                type="number"
                min={1}
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="budget" className="mb-1 block text-xs font-semibold">
                Maks Anggaran / Paket (Rp) *
              </label>
              <input
                id="budget"
                type="number"
                min={1000}
                step={500}
                required
                value={maxBudgetPerUnit}
                onChange={(e) => setMaxBudgetPerUnit(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="del-date" className="mb-1 block text-xs font-semibold">
                Tanggal Pengiriman *
              </label>
              <input
                id="del-date"
                type="date"
                required
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="del-time" className="mb-1 block text-xs font-semibold">
                Rentang Waktu
              </label>
              <input
                id="del-time"
                value={deliveryTimeWindow}
                onChange={(e) => setDeliveryTimeWindow(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
          </div>

          <p className="rounded-xl bg-surface-muted px-3 py-2 text-xs text-foreground-muted">
            Estimasi plafon anggaran makanan:{" "}
            <strong className="font-mono text-foreground">
              {formatIDR(Math.max(0, quantity * maxBudgetPerUnit))}
            </strong>{" "}
            (belum termasuk ongkir & biaya layanan platform).
          </p>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-base font-bold text-foreground">3. Lokasi, Kemasan & Catatan</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="city" className="mb-1 block text-xs font-semibold">Kota *</label>
              <input
                id="city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="district" className="mb-1 block text-xs font-semibold">Kecamatan *</label>
              <input
                id="district"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="mb-1 block text-xs font-semibold">Alamat Pengiriman *</label>
              <input
                id="address"
                required
                value={destinationAddress}
                onChange={(e) => setDestinationAddress(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="pack" className="mb-1 block text-xs font-semibold">Standar Kemasan</label>
              <input
                id="pack"
                value={packagingRequirements}
                onChange={(e) => setPackagingRequirements(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
            <div>
              <label htmlFor="diet" className="mb-1 block text-xs font-semibold">Catatan Alergi / Diet</label>
              <input
                id="diet"
                value={dietaryNotes}
                onChange={(e) => setDietaryNotes(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>
          </div>
        </Card>

        {error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
            {error}
          </div>
        ) : null}

        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <label className="flex items-start gap-2.5 text-xs text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={reviewed}
              onChange={(e) => setReviewed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-emerald-900"
            />
            <span>
              Saya telah memeriksa seluruh detail jumlah, anggaran, tanggal, dan lokasi pengiriman
              sebelum RFQ ini dibuka untuk UMKM.
            </span>
          </label>
          <Button type="submit" size="lg" className="shrink-0">
            <CheckCircle2 className="h-4 w-4" />
            Terbitkan RFQ
          </Button>
        </Card>
      </form>
    </AppShell>
  );
}
