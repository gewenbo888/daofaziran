import type { Metadata } from "next";
import { PlanePage } from "@/components/PlanePage";

export const metadata: Metadata = {
  title: "Earth · 地 — Market Economy, Hayek & Friedman | Dao Fa Ziran",
  description:
    "The plane of exchange. The market is not a place — it is a discovery procedure. Hayek showed why; Friedman showed that monetary policy is its deepest variable.",
  alternates: { canonical: "/di" },
};

export default function Page() {
  return <PlanePage id="di" />;
}
