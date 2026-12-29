import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  href = "/",
  inverted = false,
  className,
}: {
  href?: string;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 font-bold tracking-tight", className)}
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm",
          inverted
            ? "border-gold-400/50 bg-gold-500 text-emerald-950"
            : "border-emerald-800/20 bg-emerald-900 text-gold-400"
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 13a8 8 0 0 1 16 0" />
          <path d="M2 13h20" />
          <path d="M6 17h12" />
          <path d="M12 3v2" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-extrabold tracking-tight",
            inverted ? "text-white" : "text-emerald-950"
          )}
        >
          SAJI<span className={inverted ? "text-gold-400" : "text-gold-600"}>BERSAMA</span>
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-medium tracking-wide uppercase",
            inverted ? "text-emerald-100/80" : "text-foreground-muted"
          )}
        >
          Bekasi Pilot · Demo
        </span>
      </span>
    </Link>
  );
}
