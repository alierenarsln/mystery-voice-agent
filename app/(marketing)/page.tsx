import type { Metadata } from "next";
import { LandingContent } from "@/components/marketing/landing-content";

export const metadata: Metadata = {
  title: "Mystery Voice — AI Gizli Müşteri ile Satış Denetimi",
  description:
    "Otomatik AI gizli müşteri telefon aramaları satış ekibinizi sahada test eder, çağrıları rubriğe göre puanlar; transkript, ses kaydı ve koçluk raporu sunar.",
};

export default function LandingPage() {
  return <LandingContent />;
}
