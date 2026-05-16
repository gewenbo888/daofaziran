import type { Metadata } from "next";
import { PlanePage } from "@/components/PlanePage";

export const metadata: Metadata = {
  title: "Nature · 自然 — String Theory, Aristotle & Witten | Dao Fa Ziran",
  description:
    "The source plane. Aristotle's prime mover and Witten's M-theory point at the same thing: ONE ABOVE ALL · ALL AT ONCE. The substrate before any differentiation.",
  alternates: { canonical: "/ziran" },
};

export default function Page() {
  return <PlanePage id="ziran" />;
}
