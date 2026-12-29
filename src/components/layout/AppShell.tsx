"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  Bell,
  ClipboardList,
  FilePlus2,
  HelpCircle,
  LayoutDashboard,
  Menu,
  MessageSquareWarning,
  PackageCheck,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Store,
  Thermometer,
  UserCircle2,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { cn } from "@/lib/utils";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import type { UserRole } from "@/types/domain";
import { DemoBadge } from "@/components/ui/primitives";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BUYER_NAV: NavItem[] = [
  { href: "/buyer/dashboard", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/buyer/requests", label: "Permintaan (RFQ)", icon: ClipboardList },
  { href: "/buyer/requests/new", label: "Buat Permintaan", icon: FilePlus2 },
  { href: "/buyer/orders", label: "Pesanan Saya", icon: PackageCheck },
  { href: "/buyer/profile", label: "Profil Buyer", icon: UserCircle2 },
];

const SELLER_NAV: NavItem[] = [
  { href: "/seller/dashboard", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/seller/requests", label: "Cari Permintaan", icon: ClipboardList },
  { href: "/seller/quotes", label: "Penawaran Saya", icon: Activity },
  { href: "/seller/orders", label: "Pesanan Masuk", icon: PackageCheck },
  { href: "/seller/batches", label: "Catatan Batch & QR", icon: Store },
  { href: "/seller/capacity", label: "Kapasitas & Jadwal", icon: SlidersHorizontal },
  { href: "/seller/earnings", label: "Ringkasan Pendapatan", icon: Wallet },
  { href: "/seller/profile", label: "Profil UMKM", icon: UserCircle2 },
];

const ADMIN_NAV: NavItem[] = [
  { href: "/admin/dashboard", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/sellers", label: "Verifikasi UMKM", icon: Users },
  { href: "/admin/requests", label: "Pantau RFQ", icon: ClipboardList },
  { href: "/admin/orders", label: "Pantau Order", icon: PackageCheck },
  { href: "/admin/complaints", label: "Komplain", icon: MessageSquareWarning },
  { href: "/admin/iot", label: "IoT Monitoring", icon: Thermometer },
  { href: "/admin/settings/fees", label: "Pengaturan Biaya", icon: SlidersHorizontal },
  { href: "/admin/reports", label: "Laporan Dampak", icon: BarChart3 },
];

const SHARED_NAV: NavItem[] = [
  { href: "/notifications", label: "Notifikasi", icon: Bell },
  { href: "/settings", label: "Pengaturan", icon: Settings },
  { href: "/help", label: "Bantuan", icon: HelpCircle },
];

const ROLE_META: Record<UserRole, { label: string; home: string; badge: string }> = {
  BUYER: { label: "Buyer", home: "/buyer/dashboard", badge: "DKM Al-Ikhlas (DEMO)" },
  SELLER: { label: "Seller", home: "/seller/dashboard", badge: "Dapur Bu Sari (DEMO)" },
  ADMIN: { label: "Admin", home: "/admin/dashboard", badge: "Ops SAJIBERSAMA" },
};

export function AppShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { setActiveRole, notifications, resetDemoData } = useDemoStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = role === "BUYER" ? BUYER_NAV : role === "SELLER" ? SELLER_NAV : ADMIN_NAV;
  const unreadCount = notifications.filter(
    (n) => !n.read && (n.roleTarget === role || n.roleTarget === "ALL")
  ).length;

  function handleRoleSwitch(target: UserRole) {
    setActiveRole(target);
    router.push(ROLE_META[target].home);
    setDrawerOpen(false);
  }

  function handleReset() {
    resetDemoData();
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 py-4">
        <BrandLogo href="/" />
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="rounded-lg p-1.5 text-foreground-muted hover:bg-surface-muted lg:hidden"
          aria-label="Tutup menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Demo Role Switcher */}
      <div className="mx-3 mb-4 rounded-xl border border-gold-400/40 bg-gold-50 p-2.5">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider text-gold-700 uppercase">
            Switch Peran Demo
          </span>
          <button
            type="button"
            onClick={handleReset}
            title="Reset data demo ke kondisi awal"
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-gold-700 hover:bg-gold-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {(["BUYER", "SELLER", "ADMIN"] as UserRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRoleSwitch(r)}
              className={cn(
                "rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
                role === r
                  ? "bg-emerald-900 text-white shadow-xs"
                  : "bg-surface text-foreground-muted hover:bg-surface-muted hover:text-foreground"
              )}
            >
              {ROLE_META[r].label}
            </button>
          ))}
        </div>
        <p className="mt-1.5 truncate text-[10px] text-gold-700/80">
          Aktif: {ROLE_META[role].badge}
        </p>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        <div>
          <p className="mb-1.5 px-2.5 text-[10px] font-bold tracking-wider text-foreground-muted uppercase">
            Menu {ROLE_META[role].label}
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== ROLE_META[role].home &&
                  pathname.startsWith(item.href + "/"));
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-emerald-900 text-white shadow-xs"
                        : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="mb-1.5 px-2.5 text-[10px] font-bold tracking-wider text-foreground-muted uppercase">
            Lainnya
          </p>
          <ul className="space-y-0.5">
            {SHARED_NAV.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={cn(
                      "flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-emerald-100 text-emerald-900"
                        : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.href === "/notifications" && unreadCount > 0 ? (
                      <span className="rounded-full bg-gold-500 px-1.5 py-0.5 text-[10px] font-bold text-emerald-950">
                        {unreadCount}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/"
          className="flex items-center justify-center rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-foreground-muted hover:bg-surface-muted hover:text-foreground"
        >
          ← Kembali ke Landing Page
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-emerald-950/40 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative h-full w-72 max-w-[85vw] bg-surface shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground lg:hidden"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-xs font-semibold text-foreground-muted">
              Area <span className="text-emerald-900">{ROLE_META[role].label}</span>
            </span>
            <DemoBadge label="MODE DEMO" />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground-muted hover:bg-surface-muted hover:text-foreground"
              aria-label="Notifikasi"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-emerald-950">
                  {unreadCount}
                </span>
              ) : null}
            </Link>
            <span className="hidden rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground sm:inline-block">
              {ROLE_META[role].badge}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
