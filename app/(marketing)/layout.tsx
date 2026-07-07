import * as React from "react";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Footer } from "@/components/marketing/footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface-card)" }}>
      <MarketingNav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
