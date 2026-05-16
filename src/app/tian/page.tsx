import type { Metadata } from "next";
import { PlanePage } from "@/components/PlanePage";

export const metadata: Metadata = {
  title: "Heaven · 天 — Dataism, Pythagoras & Turing | Dao Fa Ziran",
  description:
    "Reality as mathematics. Algorithm, compute, data — the trinity that, in any sufficient quantity, instantiates intelligence. Pythagoras to Turing in one line.",
  alternates: { canonical: "/tian" },
};

export default function Page() {
  return <PlanePage id="tian" />;
}
