import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers";

// Fonts (Inter / Inter Tight / JetBrains Mono) are self-hosted via @font-face
// in globals.css (files in /public/fonts). No Google Fonts CDN.

export const metadata: Metadata = {
  title: "Mystery Voice — Gizli Müşteri Voice Agent",
  description:
    "AI ile satış ekiplerinizi arayıp otomatik puanlayan gizli müşteri platformu.",
  icons: { icon: "/favicon.svg" },
  // Prevent Google Translate from mutating the DOM (it moves/wraps text nodes,
  // which breaks React hydration → removeChild/appendChild crashes → blank page).
  other: { google: "notranslate" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" translate="no" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
