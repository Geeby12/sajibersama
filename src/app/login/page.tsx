"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Store, User } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { Button, Card, DemoNotice } from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import type { UserRole } from "@/types/domain";

export default function LoginPage() {
  const router = useRouter();
  const { setActiveRole } = useDemoStore();
  const [role, setRole] = useState<UserRole>("BUYER");
  const [email, setEmail] = useState("buyer.demo@sajibersama.example");
  const [password, setPassword] = useState("demo-password");

  function handleDemoLogin(selectedRole: UserRole) {
    setActiveRole(selectedRole);
    const target =
      selectedRole === "BUYER"
        ? "/buyer/dashboard"
        : selectedRole === "SELLER"
        ? "/seller/dashboard"
        : "/admin/dashboard";
    router.push(target);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleDemoLogin(role);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicNavbar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <Card className="space-y-5 p-6">
          <div className="space-y-1 text-center">
            <h1 className="text-2xl font-bold tracking-tight">Masuk ke SAJIBERSAMA</h1>
            <p className="text-xs text-foreground-muted">
              Akses cepat Mode Prototype (autentikasi Supabase akan diaktifkan di Milestone 2).
            </p>
          </div>

          <DemoNotice text="Form ini tidak menyimpan kredensial nyata. Pilih salah satu peran demo untuk langsung masuk dan mencoba seluruh alur." />

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">
                Pilih Peran Demo
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "BUYER", label: "Buyer", icon: User },
                    { id: "SELLER", label: "UMKM", icon: Store },
                    { id: "ADMIN", label: "Admin", icon: ShieldCheck },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setRole(item.id);
                        setEmail(`${item.id.toLowerCase()}.demo@sajibersama.example`);
                      }}
                      className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        role === item.id
                          ? "border-emerald-900 bg-emerald-50 text-emerald-900"
                          : "border-border bg-surface text-foreground-muted hover:bg-surface-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-xs font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-xs font-semibold">
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald-800"
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              Masuk sebagai {role === "BUYER" ? "Buyer" : role === "SELLER" ? "UMKM" : "Admin"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="text-center text-xs text-foreground-muted">
            Belum punya akun?{" "}
            <Link href="/register" className="font-semibold text-emerald-900 hover:underline">
              Daftar di sini
            </Link>
          </p>
        </Card>
      </main>
    </div>
  );
}
