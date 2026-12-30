import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نرخ روز بازار | BazaarPrice AFG",
  description: "نرخ‌های امروز بازارهای هرات و کابل، ثبت‌شده توسط مردم.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8fafc",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa-AF" dir="rtl">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
