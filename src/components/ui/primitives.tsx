import React from "react";
import { cn } from "@/lib/utils";
import { AlertCircle, FlaskConical } from "lucide-react";

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-5 shadow-[0_1px_2px_rgba(15,76,58,0.04)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type BadgeVariant =
  | "emerald"
  | "gold"
  | "neutral"
  | "warning"
  | "danger"
  | "info"
  | "demo";

const badgeVariants: Record<BadgeVariant, string> = {
  emerald: "bg-emerald-100 text-emerald-900 border-emerald-200",
  gold: "bg-gold-100 text-gold-700 border-gold-200",
  neutral: "bg-surface-muted text-foreground-muted border-border",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-rose-50 text-rose-800 border-rose-200",
  info: "bg-sky-50 text-sky-800 border-sky-200",
  demo: "bg-gold-100 text-gold-700 border-gold-400/50",
};

export function Badge({
  variant = "neutral",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function DemoBadge({ label = "DEMO / SIMULASI" }: { label?: string }) {
  return (
    <Badge variant="demo">
      <FlaskConical className="h-3 w-3" />
      {label}
    </Badge>
  );
}

export function DemoNotice({
  text = "Seluruh nama UMKM, harga, kapasitas, transaksi, dan pembacaan sensor di halaman ini adalah data DEMO / SIMULASI untuk pengujian prototype.",
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border border-gold-400/40 bg-gold-50 px-3.5 py-2.5 text-xs text-gold-700",
        className
      )}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
      <p className="leading-relaxed">
        <strong className="font-semibold">Mode Prototype:</strong> {text}
      </p>
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-emerald-900 text-white hover:bg-emerald-800 active:bg-emerald-950 shadow-sm",
  secondary:
    "bg-gold-500 text-emerald-950 hover:bg-gold-400 active:bg-gold-600 shadow-sm font-semibold",
  outline:
    "border border-border bg-surface text-foreground hover:bg-surface-muted",
  ghost: "text-foreground-muted hover:bg-surface-muted hover:text-foreground",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-lg",
  md: "h-10 px-4 text-sm rounded-xl",
  lg: "h-12 px-6 text-sm rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      {...props}
    />
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; variant: BadgeVariant }> = {
    DRAFT: { label: "Draft", variant: "neutral" },
    OPEN: { label: "Terbuka", variant: "info" },
    QUOTATIONS_RECEIVED: { label: "Penawaran Masuk", variant: "gold" },
    UNDER_REVIEW: { label: "Ditinjau", variant: "warning" },
    AWARDED: { label: "Dipilih", variant: "emerald" },
    ORDER_CREATED: { label: "Order Dibuat", variant: "emerald" },
    CANCELLED: { label: "Dibatalkan", variant: "danger" },
    EXPIRED: { label: "Kedaluwarsa", variant: "neutral" },
    SUBMITTED: { label: "Diajukan", variant: "info" },
    SHORTLISTED: { label: "Masuk Daftar", variant: "gold" },
    REJECTED: { label: "Ditolak", variant: "danger" },
    VERIFIED: { label: "Terverifikasi", variant: "emerald" },
    PENDING: { label: "Menunggu Verifikasi", variant: "warning" },
    UNVERIFIED: { label: "Belum Verifikasi", variant: "neutral" },
    SUSPENDED: { label: "Ditangguhkan", variant: "danger" },
    CONFIRMED: { label: "Dikonfirmasi", variant: "info" },
    PRODUCTION: { label: "Sedang Diproduksi", variant: "warning" },
    READY_TO_SHIP: { label: "Siap Dikirim", variant: "gold" },
    DISPATCHED: { label: "Dalam Pengiriman", variant: "info" },
    DELIVERED: { label: "Tiba di Lokasi", variant: "emerald" },
    COMPLETED: { label: "Selesai", variant: "emerald" },
    SIMULATED_PENDING: { label: "Simulasi: Belum Bayar", variant: "warning" },
    MANUAL_PROOF_UPLOADED: { label: "Bukti Diunggah (DEMO)", variant: "info" },
    SIMULATED_PAID: { label: "Simulasi: Lunas", variant: "emerald" },
    ONLINE: { label: "Online", variant: "emerald" },
    OFFLINE: { label: "Offline", variant: "danger" },
    OPEN_COMPLAINT: { label: "Terbuka", variant: "danger" },
    IN_REVIEW: { label: "Ditinjau", variant: "warning" },
    RESOLVED: { label: "Selesai", variant: "emerald" },
  };
  const cfg = map[status] ?? { label: status, variant: "neutral" as BadgeVariant };
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}

export function PageHeader({
  title,
  description,
  actions,
  badge,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          {badge}
        </div>
        {description ? (
          <p className="max-w-2xl text-sm text-foreground-muted">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = "emerald",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: React.ReactNode;
  accent?: "emerald" | "gold" | "neutral";
}) {
  const iconBg =
    accent === "gold"
      ? "bg-gold-100 text-gold-700"
      : accent === "emerald"
      ? "bg-emerald-100 text-emerald-900"
      : "bg-surface-muted text-foreground-muted";
  return (
    <Card className="flex items-start justify-between gap-3">
      <div className="space-y-1 min-w-0">
        <p className="text-xs font-medium text-foreground-muted">{label}</p>
        <p className="text-2xl font-bold tracking-tight text-foreground tabular-nums truncate">
          {value}
        </p>
        {hint ? <p className="text-[11px] text-foreground-muted">{hint}</p> : null}
      </div>
      {icon ? (
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", iconBg)}>
          {icon}
        </div>
      ) : null}
    </Card>
  );
}
