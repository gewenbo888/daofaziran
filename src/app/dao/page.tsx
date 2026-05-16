import type { Metadata } from "next";
import { PlanePage } from "@/components/PlanePage";

export const metadata: Metadata = {
  title: "Tao · 道 — Evolution, Laozi & Darwin | Dao Fa Ziran",
  description:
    "The recursive rule under everything. Dao = Evolution = I-Ching = Binary = Taiji = Yin/Yang = Model. Less is More — 大道至简.",
  alternates: { canonical: "/dao" },
};

export default function Page() {
  return <PlanePage id="dao" />;
}
