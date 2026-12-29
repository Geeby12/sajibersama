import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { DemoStoreProvider } from "@/components/providers/DemoStoreProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SAJIBERSAMA — Pengadaan Makanan Massal & Pemberdayaan UMKM",
  description:
    "Platform pengadaan makanan massal berbasis permintaan (RFQ) yang menghubungkan buyer dengan UMKM lokal melalui penawaran transparan dan pemenuhan kolektif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <DemoStoreProvider>{children}</DemoStoreProvider>
      </body>
    </html>
  );
}
