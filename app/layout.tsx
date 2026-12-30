import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "\u0646\u0631\u062e \u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631 | BazaarPrice AFG",
  description: "\u0646\u0631\u062e\u200c\u0647\u0627\u06cc \u0627\u0645\u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631\u0647\u0627\u06cc \u0647\u0631\u0627\u062a \u0648 \u06a9\u0627\u0628\u0644\u060c \u062b\u0628\u062a\u200c\u0634\u062f\u0647 \u062a\u0648\u0633\u0637 \u0645\u0631\u062f\u0645.",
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
