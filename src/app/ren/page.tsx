import type { Metadata } from "next";
import { PlanePage } from "@/components/PlanePage";

export const metadata: Metadata = {
  title: "Man · 人 — Neo-Confucianism, Buddha & Confucius | Dao Fa Ziran",
  description:
    "The Human plane: Rén, Yì, Lǐ, Zhì, Xìn — the five Confucian virtues as a coordinate system for navigating roles. Confucius and the Buddha worked this plane for two and a half millennia.",
  alternates: { canonical: "/ren" },
};

export default function Page() {
  return <PlanePage id="ren" />;
}
