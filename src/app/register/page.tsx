"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Store, User } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { Button, Card, DemoNotice } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import type { UserRole } from "@/types/domain";

export default function RegisterPage() {
  const router = useRouter();
  const { setActiveRole } = useDemoStore();
  const [role, setRole] = useState<UserRole>("SELLER");
  const [fullName, setFullName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setActiveRole(role);
    router.push(role === "SELLER" ? "/seller/profile" : "/buyer/profile");
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicNavbar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <Card className="space-y-5 p-6">
          <div className="space-y-1 text-center">
            <h1 className="text-2xl font-bold tracking-tight">Daftar SAJIBERSAMA</h1>
            <p className="text-xs text-foreground-muted">
              Simulasi pendaftaran awal untuk mencoba onboarding Buyer atau UMKM.
            </p>
          </div>

          <DemoNotice text="Registrasi database & verifikasi email Supabase diimplementasikan pada Milestone 2. Saat ini diarahkan ke profil demo." />

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole("BUYER")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-semibold cursor-pointer ${
                  role === "BUYER"
                    ? "border-emerald-900 bg-emerald-50 text-emerald-900"
                    : "border-border text-foreground-muted hover:bg-surface-muted"
                }`}
              >
                <User className="h-4 w-4" /> Buyer / Panitia
              </button>
              <button
                type="button"
                onClick={() => setRole("SELLER")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-semibold cursor-pointer ${
                  role === "SELLER"
                    ? "border-emerald-900 bg-emerald-50 text-emerald-900"
                    : "border-border text-foreground-muted hover:bg-surface-muted"
                }`}
              >
                <Store className="h-4 w-4" /> UMKM Seller
              </button>
            </div>

            <div>
              <label htmlFor="fullName" className="mb-1 block text-xs font-semibold">
                Nama Lengkap
              </label>
              <input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Contoh: Siti Aminah"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <div>
              <label htmlFor="orgName" className="mb-1 block text-xs font-semibold">
                {role === "SELLER" ? "Nama Usaha / Dapur" : "Organisasi / Masjid (opsional)"}
              </label>
              <input
                id="orgName"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder={role === "SELLER" ? "Contoh: Dapur Barokah" : "Contoh: DKM Al-Ikhlas"}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <div>
              <label htmlFor="regEmail" className="mb-1 block text-xs font-semibold">
                Email
              </label>
              <input
                id="regEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="nama@contoh.id"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              Lanjut ke Onboarding (Demo)
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="text-center text-xs text-foreground-muted">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-semibold text-emerald-900 hover:underline">
              Masuk di sini
            </Link>
          </p>
        </Card>
      </main>
    </div>
  );
}
