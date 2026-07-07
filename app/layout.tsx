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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
