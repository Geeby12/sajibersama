"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { DemoBadge } from "@/components/ui/primitives";

const NAV_LINKS = [
  { href: "/how-it-works", label: "Cara Kerja" },
  { href: "/for-buyers", label: "Untuk Buyer" },
  { href: "/for-sellers", label: "Untuk UMKM" },
];

export function PublicNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden md:inline-flex">
            <DemoBadge label="PROTOTYPE DEMO" />
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground-muted transition-colors hover:text-emerald-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/buyer/dashboard"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-50"
          >
            Buka Demo App
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            Masuk
          </Link>
          <Link
            href="/buyer/requests/new"
            className="rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800"
          >
            Buat Permintaan
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu navigasi"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            <Link
              href="/buyer/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-900"
            >
              Masuk ke Dashboard Demo
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-border px-3 py-2.5 text-center text-sm font-medium text-foreground"
            >
              Masuk / Daftar
            </Link>
            <Link
              href="/buyer/requests/new"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-emerald-900 px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Buat Permintaan Pesanan
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
