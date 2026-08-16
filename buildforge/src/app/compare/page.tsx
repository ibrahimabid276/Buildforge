import type { Metadata } from "next";
import CompareClient from "./CompareClient";

export const metadata: Metadata = {
  title: "Compare Hardware — CPUs, GPUs, RAM, SSDs, and Full Builds",
  description: "Compare CPUs, GPUs, RAM, SSDs, or two complete PC builds side by side with clear performance, value, and power comparisons.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return <CompareClient />;
}
